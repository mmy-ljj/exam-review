///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Ström and Tomas Akenine-Möller
///////////////////////////////////////////////////////////////////////////////////////////////
// the real time transform is here
///////////////////////////////////////////////////////////////////////////////////////////////

const GAMESTATE_WELCOME = 0;
const GAMESTATE_PLAY    = 1;
const GAMESTATE_SPEEDUP = 2;
const GAMESTATE_DONE    = 3;

function SamBrick()
{
    this.mR = 255;
    this.mG = 0;
    this.mB = 0;
    this.mCollisionActive = true;
    this.mIsDisappearing = false;
    this.mTimer = new SamTimerObj(500, 1, SAM_INTERPOLATION_SMOOTHSTEP);   // the brick disappears in an animation (500 ms long)
}

function BreakoutMouseClick(e)
{
    if (!e) e = event;
    e.preventDefault();
//    console.log("type: " + e.type);
    var canvas = document.getElementById("real_time_transform_canvas");        // safest way to get the canvas
    var game2D = canvas.mSamObj.mSamGame2DObj;
    if(game2D)
    {

        switch(e.type)
        {
            case "mousedown":
                game2D.fRegisterMouseTouch(SAM_CLICK_TOUCH_DOWN);
                break;
            case "mouseup":
                game2D.fRegisterMouseTouch(SAM_CLICK_TOUCH_UP);
                break;
        }
    }
}

function BreakoutMouseMove(e)
{
    if (!e) e = event;
    e.preventDefault();

    var canvas = document.getElementById("real_time_transform_canvas");        // safest way to get the canvas
    var game2D = canvas.mSamObj.mSamGame2DObj;

    var localX = e.pageX - canvas.offsetLeft - game2D.mOrigImageTopLeft.x;
    var localY = e.pageY - canvas.offsetTop - game2D.mOrigImageTopLeft.y;


    if(localX >= 0 && localX < game2D.mOrigImageWidth)
    {
        if(localY >=0 && localY < game2D.mOrigImageHeight)
	{
	    var updatedX = Math.round(Math.min(28-4, Math.max(0, 28*localX/game2D.mOrigImageWidth-4)));
	    var updatedY = Math.round(Math.min(32-4, Math.max(0 ,32*localY/game2D.mOrigImageHeight-4)));
	    game2D.mSourceBlockTopLeft.set(updatedX, updatedY);
            // reqeust rendering of the frame when the user clicked
            game2D.fPostRedisplay(true);
            samSafeRequestAnimFrame(samBigRenderLoop);
	}
    }
}

function BreakoutTouchDown(e)
{
//    debug_current_event = "Event: touch down";
    if (!e) e = event;
    var canvas = e.currentTarget;
    canvas.mSamObj.mLeftMouseIsDown = 1;
    canvas.mSamObj.mMouseCoordX = e.targetTouches[0].pageX - canvas.offsetLeft;
    canvas.mSamObj.mMouseCoordY = e.targetTouches[0].pageY - canvas.offsetTop;
    canvas.mSamObj.mPrevMouseCoordX = canvas.mSamObj.mMouseCoordX;
    canvas.mSamObj.mPrevMouseCoordY = canvas.mSamObj.mMouseCoordY;
    var game2D = canvas.mSamObj.mSamGame2DObj;
    game2D.fRegisterMouseTouch(SAM_CLICK_TOUCH_DOWN);
}

function BreakoutTouchXY(e)
{
//    debug_current_event = "Event: touch xy";
    if (!e) e = event;
    var canvas = e.currentTarget;
    e.preventDefault();
    canvas.mSamObj.mPrevMouseCoordX = canvas.mSamObj.mMouseCoordX;
    canvas.mSamObj.mPrevMouseCoordY = canvas.mSamObj.mMouseCoordY;
    canvas.mSamObj.mMouseCoordX = e.targetTouches[0].pageX - canvas.offsetLeft;
    canvas.mSamObj.mMouseCoordY = e.targetTouches[0].pageY - canvas.offsetTop;
}

function BreakoutTouchUp(e)
{
//    debug_current_event = "Event: touch up";
    if (!e) e = event;
    var canvas = e.currentTarget;
    canvas.mSamObj.mLeftMouseIsDown = 0;
    canvas.mSamObj.mPrevMouseCoordX = canvas.mSamObj.mMouseCoordX;
    canvas.mSamObj.mPrevMouseCoordY = canvas.mSamObj.mMouseCoordY;
    var game2D = canvas.mSamObj.mSamGame2DObj;
    game2D.fRegisterMouseTouch(SAM_CLICK_TOUCH_UP);
}


function fCH9_InitCompressionCanvas()
{
    var canvas;
    var game2D;
    canvas = document.getElementById("real_time_transform_canvas");
    gSamFigures.push(canvas);

    canvas.mSamObj = new SamObj(canvas);

    game2D = new SamGame2DObj(canvas);
    canvas.mSamObj.mSamGame2DObj = game2D;

    canvas.addEventListener("mousedown", BreakoutMouseClick, false);
    canvas.addEventListener("mouseup", BreakoutMouseClick, false);

    canvas.addEventListener("mousemove",   BreakoutMouseMove, false);

    canvas.addEventListener("touchstart",  BreakoutTouchDown, false);
//    canvas.addEventListener("touchmove",   BreakoutTouchXY, true);
    canvas.addEventListener("touchmove",   BreakoutMouseMove, true);
    canvas.addEventListener("touchend",    BreakoutTouchUp, false);
    canvas.addEventListener("touchcancel", BreakoutTouchUp, false);

    game2D.mGameState = GAMESTATE_WELCOME;

    // the playground is the area where the ball bounces against the walls
    // these values will be initialized in fResizeWindow()
    game2D.mPlayGroundMin = new Vec2(0,0);
    game2D.mPlayGroundMax = new Vec2(canvas.width, canvas.height);

    game2D.mOrigImageCenter = new Vec2(canvas.width/5, canvas.height/2);
    game2D.mOrigImageWidth = canvas.width/5;
    game2D.mOrigImageHeight = game2D.mOrigImageWidth*32/28;
    game2D.mOrigImageTopLeft = new Vec2(game2D.mOrigImageCenter.x-game2D.mOrigImageWidth/2, game2D.mOrigImageCenter.y-game2D.mOrigImageHeight/2);

//    console.log("fran borjan " + game2D.mOrigImageWidth + " " + game2D.mOrigImageHeight);

    game2D.mBlockCenter = new Vec2(canvas.width/2, canvas.height/2);
    game2D.mTransformedBlockCenter = new Vec2(4*canvas.width/5, canvas.height/2);
    game2D.mBlockSize = canvas.width/5;
    game2D.mSourceBlockTopLeft = new Vec2(0, 0);

    // init class to help with keeping track of frame time, and returning an average FPS
    game2D.mFrameTimeCounter = new SamFPSCounter();
    game2D.mFrameTimeCounter.fRestart();


    var winWidth = samGetWindowWidth();
    var winHeight = samGetWindowHeight();
    var winsize = Math.min(winWidth, winHeight);

    var pointsize = (winsize / 800.0) * 12.0;
    if(pointsize < 2) pointsize = 2;
    pointsize = Math.round(pointsize);
    var myfont = pointsize + "pt Helvetica";
    var myboldfont = "bold " + myfont;

    //-----------------------------------------------------------------------------------------------------------
    // init all the text windows (with smooth in and smooth out)
    //-----------------------------------------------------------------------------------------------------------
    var text;
    text = "这里将动态展示向量的概念。向量通常画成箭头。在这个小游戏式的交互式图解示中，" +
           "小球的速度是一个向量。箭头的定向表示运动方向，长度则与小球的速率成正比。" +
           "使用左/右方向键移动挡板，也可以点按并拖动来控制。 \n \n 单击或点按即可开始！";
    game2D.mWelcomeTextWindow = new SamTextWindowObj();
    game2D.mWelcomeTextWindow.fSetUp(0.2, 0.2, 0.6, 0.4,  100,140,250, 0.5,   0, 0, 0, 0.5);
    game2D.mWelcomeTextWindow.fSetText(myboldfont, "欢迎！", myfont , text, 0, 0, 0, 0.8);
//    console.log("scaled sans: " + gPointScale);
    game2D.mWelcomeTextWindow.fStartSmoothIn();

    game2D.mClickToStartTextWindow = new SamTextWindowObj();
    game2D.mClickToStartTextWindow.fSetUp(0.3, 0.6, 0.4, 0.2,  100,140,250, 0.5,   0, 0, 0, 0.5);
    game2D.mClickToStartTextWindow.fSetText(myboldfont, "单击或点按开始！", myfont , "", 0, 0, 0, 0.8);
    game2D.mClickToStartTextWindow.fReset();

    text = "接下来，小球的速度将提高 50%。你会看到表示速度的向量变长。 \n \n 单击或点按继续。";
    game2D.mSpeedupTextWindow = new SamTextWindowObj();
    game2D.mSpeedupTextWindow.fSetUp(0.3, 0.3, 0.4, 0.2,  100,140,250, 0.5,   0, 0, 0, 0.5);
    game2D.mSpeedupTextWindow.fSetText(myboldfont, "加速", myfont , text, 0, 0, 0, 0.8);
    game2D.mSpeedupTextWindow.fReset();

    text = "你击中了所有砖块！现在也许该回到线性代数的学习中了……";
    game2D.mDoneTextWindow = new SamTextWindowObj();
    game2D.mDoneTextWindow.fSetUp(0.3, 0.3, 0.4, 0.2,  100,140,250, 0.5,   0, 0, 0, 0.5);
    game2D.mDoneTextWindow.fSetText(myboldfont, "恭喜！", myfont , text, 0, 0, 0, 0.8);
    game2D.mDoneTextWindow.fReset();

    text = "小球的向量就是它的速度，\n由方向和速率构成，这里用箭头表示。";
    game2D.mVectorTextWindow = new SamTextWindowObj();
    game2D.mVectorTextWindow.fSetUp(0.0, 0.5, 0.25, 0.2,  100,140,250, 0.5,   0, 0, 0, 0.5);
    game2D.mVectorTextWindow.fSetText(myboldfont, "", myfont , text, 0, 0, 0, 0.8);
    game2D.mVectorTextWindow.fReset();


    game2D.image16x = new Image();
    game2D.image16x.src = 'felix-orig-x16.png';
    game2D.image1x = new Image();
    game2D.image1x.src = 'felix-orig-x1.png';
    game2D.imageTransformed = new Image();
    game2D.imageTransformed.src = 'felix-transformedAll4x4.png';

    game2D.image16x.onload = function()
    {
        game2D.fPostRedisplay(true);
    };
    game2D.image1x.onload = function()
    {
        game2D.fPostRedisplay(true);
    };
    game2D.imageTransformed.onload = function()
    {
        game2D.fPostRedisplay(true);
    };


    // next follows function initializations...
    // (these functions are not called now, but rather just initialized, so we can call them later on)
    //==============================================================================================
    // fRender() is a "virtual" function from SamGame2DObj -- the user must implement this one
    //==============================================================================================
    game2D.fRender = function()
    {
        var timePerFrame = this.mFrameTimeCounter.fRegisterFrame();     // takes case of timing of the frame --> to display FPS
        //console.log("fRender: " + timePerFrame);

        var canvas = this.mParentCanvas;
        var ctx = canvas.getContext("2d");

        // fRender was probably called because we got a PostRedisplay, so set it to false
        this.fPostRedisplay(false);    // must be done before render calls, because, they may ask for a PostRedisplay

        // clear frame
        var w = canvas.width;
        var h = canvas.height;
        ctx.fillStyle = "rgb(248,248,248)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle ="rgb(240,240,240)";
        ctx.beginPath();
        ctx.moveTo(0.5,   0.5);
        ctx.lineTo(w-0.5, 0.5);
        ctx.lineTo(w-0.5, h-0.5);
        ctx.lineTo(0.5,   h-0.5);
        ctx.closePath();
        ctx.stroke();

        this.fRenderImage(canvas, ctx);

    };

    //==============================================================================================
    // fResizeCanvas() is a "virtual" function from SamGame2DObj -- the user must implement this one
    //==============================================================================================
    game2D.fResizeCanvas = function()
    {
        //console.log("   fResizeCanvas() --- SamGame2DObj()");
        var canvas = this.mParentCanvas;
        var W = samGetWindowWidth();
        var H = samGetWindowHeight();
        var width = W - 120;
        var height = H * 0.3;
        // for breakout, we want an aspect ratio of 1536:2048 (e.g., 3:4, 600:800)
        if(height * 12.0 / 4.0 < width)
        {
            canvas.width = height * 12.0 / 4.0;  // TODO: not a good thing to have it dependent on height, because it can change when fullscreen --> wobble /TAM
            canvas.height = height;
        }
        else
        {
            canvas.width = width;
            canvas.height = width * 4.0 / 12.0;
        }

        this.mBallSpeedPerMilliSecond = canvas.height * 0.00025;     // speed depends on resolution

        // initialize the playground, i.e., the area where the ball can be located. The velocity vector can
        // be visualized outside the playground, and therefore, the "width" outside the playground
        // depends on the mBallSpeedPerMilliSecond.
        // we actually show the speed per 250 ms (because that makes it sufficiently long), so mult by 250
        var guardband = Math.round(this.mBallSpeedPerMilliSecond * 250*1.5);  // times 1.5, because speed increases by 50% later
        this.mPlayGroundMin.set(guardband*0.75, guardband);
        this.mPlayGroundMax.set(canvas.width - guardband*0.75, canvas.height - guardband*0.01);

	this.mOrigImageCenter.set(canvas.width/5, canvas.height/2);
	this.mOrigImageWidth = canvas.width/5;
	this.mOrigImageHeight = this.mOrigImageWidth*32/28;
	this.mOrigImageTopLeft.set(this.mOrigImageCenter.x-this.mOrigImageWidth/2, this.mOrigImageCenter.y-this.mOrigImageHeight/2);
//	this.mSourceBlockTopLeft.set(0, 0);

	this.mBlockCenter.set(canvas.width/2, canvas.height/2);
	this.mTransformedBlockCenter.set(4*canvas.width/5, canvas.height/2);
	this.mBlockSize = canvas.width/5;





    };

    //==============================================================================================
    // fRestart() initializes everything for a new fresh round of playing
    //==============================================================================================
    game2D.fRestart = function()
    {
        this.mFrameTimeCounter.fRestart();
        this.mGameState = GAMESTATE_WELCOME;
        this.fResizeCanvas();                   // recomputes a lot of the values

    };

    // helper function: render all the active bricks...
    game2D.fRenderImage = function(canvas, ctx)
    {

        // Draw pixels to an off-screen canvas.
	var off_screen_canvas = document.createElement('canvas').getContext('2d');
	off_screen_canvas.drawImage(game2D.image1x,0,0);

	var image_data = off_screen_canvas.getImageData(this.mSourceBlockTopLeft.x, this.mSourceBlockTopLeft.y, 4, 4).data;

        // Draw transformed pixels to an off-screen canvas. 
	var off_screen_canvas_t = document.createElement('canvas').getContext('2d');
	off_screen_canvas_t.drawImage(game2D.imageTransformed,0,0);
	var image_data_t = off_screen_canvas_t.getImageData(4*this.mSourceBlockTopLeft.x, 4*this.mSourceBlockTopLeft.y, 4, 4).data;

	// Draw original image
        ctx.drawImage(game2D.image16x, this.mOrigImageTopLeft.x, this.mOrigImageTopLeft.y, this.mOrigImageWidth, this.mOrigImageHeight);
	ctx.beginPath();
	ctx.lineWidth="2";
	ctx.strokeStyle="red";

	var pixelWidth = this.mOrigImageWidth/28;
        var pixelHeight = this.mOrigImageHeight/32;

	ctx.rect(this.mOrigImageTopLeft.x + pixelWidth*this.mSourceBlockTopLeft.x, this.mOrigImageTopLeft.y + pixelHeight*this.mSourceBlockTopLeft.y, 4*pixelWidth, 4*pixelHeight);
	ctx.stroke();

	var startx = this.mBlockCenter.x-this.mBlockSize/2;
        var starty = this.mBlockCenter.y-this.mBlockSize/2;
	var pixWidth = this.mBlockSize/4;
	var pixPaintWidth = pixWidth*1.05;

	// Draw block before transform
        for(var yy = 0; yy < 4; yy++)
	{
	    for(var xx = 0; xx < 4; xx++)
	    {
		var gray = image_data[(yy*4+ xx)*4];
		ctx.fillStyle = "rgba("+gray+","+gray+","+gray+","+(255/255)+")";
		ctx.fillRect(startx+pixWidth*xx, starty+pixWidth*yy, pixPaintWidth, pixPaintWidth);
	    }
	}

	var startx = this.mTransformedBlockCenter.x-this.mBlockSize/2;
        var starty = this.mTransformedBlockCenter.y-this.mBlockSize/2;
	var pixWidth = this.mBlockSize/4;
	var pixPaintWidth = pixWidth*1.05;

	// Draw block after transform
        for(var yy = 0; yy < 4; yy++)
	{
	    for(var xx = 0; xx < 4; xx++)
	    {
		var gray = image_data_t[(yy*4+ xx)*4];
		ctx.fillStyle = "rgba("+gray+","+gray+","+gray+","+(255/255)+")";
		ctx.fillRect(startx+pixWidth*xx, starty+pixWidth*yy, pixPaintWidth, pixPaintWidth);
	    }
	}

    };

    game2D.fRegisterMouseTouch = function(our_event)
    {
        var old = this.mClickTouch;
        this.mClickTouch = our_event;

        if(old == SAM_CLICK_TOUCH_DOWN && this.mClickTouch == SAM_CLICK_TOUCH_UP)
        {
            this.mClickedTouchedAndReleased = true;
            // reqeust rendering of the frame when the user clicked
            this.fPostRedisplay(true);
            samSafeRequestAnimFrame(samBigRenderLoop);
        }
        else
        {
            this.mClickedTouchedAndReleased = false;
        }
    };
}

function samBreakoutRestartButtonClicked(canvas_name)
{
    var canvas = document.getElementById(canvas_name);
    var game2d = canvas.mSamObj.mSamGame2DObj;
    if(game2d != null)
    {
        //console.log("Restarting Breakout...");
        game2d.mGameState = GAMESTATE_WELCOME;
        game2d.fRestart();

        game2d.mClickedTouchedAndReleased = false;
        game2d.fPostRedisplay(true);
        samSafeRequestAnimFrame(samBigRenderLoop);
        game2d.mWelcomeTextWindow.fStartSmoothIn();

    }
}
