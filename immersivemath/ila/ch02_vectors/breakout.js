///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Ström and Tomas Akenine-Möller
///////////////////////////////////////////////////////////////////////////////////////////////
// the entire breakout game is here.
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
    var canvas = document.getElementById("breakout_canvas");        // safest way to get the canvas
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


function fCH2_InitBreakoutGameCanvas()
{
    //console.log("fCH2_InitBreakoutGameCanvas()\n");
    var canvas;
    var game2D;
    canvas = document.getElementById("breakout_canvas");
    gSamFigures.push(canvas);

    canvas.mSamObj = new SamObj(canvas);

    game2D = new SamGame2DObj(canvas);
    canvas.mSamObj.mSamGame2DObj = game2D;

    canvas.addEventListener("mousedown", BreakoutMouseClick, false);
    canvas.addEventListener("mouseup", BreakoutMouseClick, false);

    canvas.addEventListener("touchstart",  BreakoutTouchDown, false);
    canvas.addEventListener("touchmove",   BreakoutTouchXY, true);
    canvas.addEventListener("touchend",    BreakoutTouchUp, false);
    canvas.addEventListener("touchcancel", BreakoutTouchUp, false);

    game2D.mNumBricksX = 8;
    game2D.mNumBricksY = 16;
    game2D.mBricks = [];
    for(var y=0; y<game2D.mNumBricksY; y++)
    {
        for(var x=0; x<game2D.mNumBricksX; x++)
        {
            var brick = new SamBrick();
            brick.mR = 128;
            brick.mG = Math.round(128*y/(game2D.mNumBricksY - 1.0) + 127);
            brick.mB = 200;
            brick.mCollisionActive = true;
            game2D.mBricks.push(brick);
        }
    }
    game2D.mNumActiveBricks = game2D.mNumBricksX * game2D.mNumBricksY;

    game2D.mBallPos = new Vec2(100,100);
    // note that we have separated out a normalized DIRECTION AND a separate scalar SPEED for the ball's VELOCITY
    game2D.mBallDir = new Vec2(0.75, -4.0);
    game2D.mBallDir.normalize();
    game2D.mBallSpeedPerMilliSecond = 0.2;
    game2D.mBallRadius = 5.0;
    game2D.mBallIsOnPaddle = true;
    game2D.mBallIsFaster = false;

    game2D.mPaddleX = 0;
    game2D.mPaddleY = 0;
    game2D.mPaddleWidth = 100;
    game2D.mPaddleHeight = 10;
    game2D.mPaddleSpeed = 0;
    game2D.mGameState = GAMESTATE_WELCOME;

    // the playground is the area where the ball bounces against the walls
    // these values will be initialized in fResizeWindow()
    game2D.mPlayGroundMin = new Vec2(0,0);
    game2D.mPlayGroundMax = new Vec2(canvas.width, canvas.height);

    // init class to help with keeping track of frame time, and returning an average FPS
    game2D.mFrameTimeCounter = new SamFPSCounter();
    game2D.mFrameTimeCounter.fRestart();


    var winWidth = samGetWindowWidth();
    var winHeight = samGetWindowHeight();
    //console.log("Breakout: w=" + winWidth + "  h=" + winHeight);
    var winsize = Math.min(winWidth, winHeight);

    var pointsize = (winsize / 800.0) * 12.0;
    if(pointsize < 2) pointsize = 2;
//    if(pointsize > 32) pointsize
    pointsize = Math.round(pointsize);
    var myfont = pointsize + "pt Helvetica";
    var myboldfont = "bold " + myfont;
    //console.log("font : " + myfont);

    //-----------------------------------------------------------------------------------------------------------
    // init all the text windows (with smooth in and smooth out)
    //-----------------------------------------------------------------------------------------------------------
    var text;
    text = "下面通过实际运动来展示向量的概念。向量通常画成箭头。这个交互式图解其实是一个小游戏，" +
           "运动小球的速度就是向量。箭头的朝向表示运动方向，箭头长度则与小球的速率成正比。" +
           "使用左右方向键移动挡板，也可以触摸并拖动挡板。\n \n 单击或点按即可开始！";
    game2D.mWelcomeTextWindow = new SamTextWindowObj();
    game2D.mWelcomeTextWindow.fSetUp(0.2, 0.2, 0.6, 0.4,  100,140,250, 0.5,   0, 0, 0, 0.5);
    game2D.mWelcomeTextWindow.fSetText(myboldfont, "欢迎！", myfont , text, 0, 0, 0, 0.8);
    console.log("scaled sans: " + gPointScale);
    game2D.mWelcomeTextWindow.fStartSmoothIn();

    game2D.mClickToStartTextWindow = new SamTextWindowObj();
    game2D.mClickToStartTextWindow.fSetUp(0.3, 0.6, 0.4, 0.2,  100,140,250, 0.5,   0, 0, 0, 0.5);
    game2D.mClickToStartTextWindow.fSetText(myboldfont, "单击或点按开始！", myfont , "", 0, 0, 0, 0.8);
    game2D.mClickToStartTextWindow.fReset();

    text = "接下来，小球的速率将提高 50%。你会看到速度向量随之变长。\n \n 单击或点按继续。";
    game2D.mSpeedupTextWindow = new SamTextWindowObj();
    game2D.mSpeedupTextWindow.fSetUp(0.3, 0.3, 0.4, 0.2,  100,140,250, 0.5,   0, 0, 0, 0.5);
    game2D.mSpeedupTextWindow.fSetText(myboldfont, "加速", myfont , text, 0, 0, 0, 0.8);
    game2D.mSpeedupTextWindow.fReset();

    text = "你击中了所有砖块！现在也许该回到线性代数的学习中了……";
    game2D.mDoneTextWindow = new SamTextWindowObj();
    game2D.mDoneTextWindow.fSetUp(0.3, 0.3, 0.4, 0.2,  100,140,250, 0.5,   0, 0, 0, 0.5);
    game2D.mDoneTextWindow.fSetText(myboldfont, "恭喜！", myfont , text, 0, 0, 0, 0.8);
    game2D.mDoneTextWindow.fReset();

    text = "小球的速度是一个向量，\n由方向和速率组成，这里用箭头表示。";
    game2D.mVectorTextWindow = new SamTextWindowObj();
    game2D.mVectorTextWindow.fSetUp(0.0, 0.5, 0.25, 0.2,  100,140,250, 0.5,   0, 0, 0, 0.5);
    game2D.mVectorTextWindow.fSetText(myboldfont, "", myfont , text, 0, 0, 0, 0.8);
    game2D.mVectorTextWindow.fReset();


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

        this.fUpdateBallAndBricks(canvas, ctx, timePerFrame);

        this.fRenderBorders(canvas, ctx);
        this.fRenderBricks(canvas, ctx);
        this.fRenderBall(canvas, ctx);
        this.fRenderPaddle(canvas, ctx);

        this.fRenderVectorsAndHelpTexts(canvas, ctx);

        if(0)
        {
            ctx.font="12pt Helvetica";
            ctx.textAlign="right";
            ctx.textBaseline="middle";
            ctx.fillStyle="rgb(64,64,200)";
            ctx.fillText("fps:" + this.mFrameTimeCounter.fGetAverageFPS(), this.mPlayGroundMax.x-10, this.mPlayGroundMin.y + 20);
        }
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
        var width = W - 60;
        var height = H * 0.7;
        // for breakout, we want an aspect ratio of 1536:2048 (e.g., 3:4, 600:800)
        if(height * 3.0 / 4.0 < width)
        {
            canvas.width = height * 3.0 / 4.0;  // TODO: not a good thing to have it dependent on height, because it can change when fullscreen --> wobble /TAM
            canvas.height = height;
        }
        else
        {
            canvas.width = width;
            canvas.height = width * 4.0 / 3.0;
        }

        //console.log("Games2D: canvas: " + canvas.width + " x " + canvas.height + "  win: " + W + " x " + H);

        this.mBallSpeedPerMilliSecond = canvas.height * 0.00025;     // speed depends on resolution

        // initialize the playground, i.e., the area where the ball can be located. The velocity vector can
        // be visualized outside the playground, and therefore, the "width" outside the playground
        // depends on the mBallSpeedPerMilliSecond.
        // we actually show the speed per 250 ms (because that makes it sufficiently long), so mult by 250
        var guardband = Math.round(this.mBallSpeedPerMilliSecond * 250*1.5);  // times 1.5, because speed increases by 50% later
        this.mPlayGroundMin.set(guardband*0.75, guardband);
        this.mPlayGroundMax.set(canvas.width - guardband*0.75, canvas.height - guardband*0.01);

        this.fInitBrickData();                                      // reinitialize the brick size etc based on playground area
        this.mBallRadius = this.mBrickHeight * 0.5;
        this.mPaddleWidth = this.mBrickWidth * 0.75;                // this is actually half the paddle width
        this.mPaddleHeight = this.mBrickHeight * 0.5;               // and half the paddle height
        this.mPaddleX = canvas.width*0.5;
        this.mPaddleY = this.mPlayGroundMax.y - this.mBrickHeight*2;

        if(this.mBallIsOnPaddle)
        {
            this.mBallPos.set(this.mPaddleX, this.mPaddleY - this.mPaddleHeight - this.mBallRadius);
        }
    };

    //==============================================================================================
    // fRestart() initializes everything for a new fresh round of playing
    //==============================================================================================
    game2D.fRestart = function()
    {
        //console.log("fRestart()");
        for(var y=0; y<game2D.mNumBricksY; y++)
        {
            for(var x=0; x<game2D.mNumBricksX; x++)
            {
                var brick = this.mBricks[x + y*this.mNumBricksX];
                brick.mR = 128;
                brick.mG = Math.round(128*y/(game2D.mNumBricksY - 1.0) + 127);
                brick.mB = 200;
                brick.mCollisionActive = true;
            }
        }
        this.mNumActiveBricks = this.mNumBricksX * this.mNumBricksY;
        this.mBallIsFaster = false;
        this.mBallSpeedPerMilliSecond = 0.2;
        this.mPaddleSpeed = 0;
        this.mFrameTimeCounter.fRestart();
        this.mGameState = GAMESTATE_WELCOME;
        this.mBallIsOnPaddle = true;
        this.mBallPos.set(this.mPaddleX, this.mPaddleY - this.mPaddleHeight - this.mBallRadius);
        this.fResizeCanvas();                   // recomputes a lot of the values

        this.mWelcomeTextWindow.fReset();
        this.mClickToStartTextWindow.fReset();
        this.mSpeedupTextWindow.fReset();
        this.mDoneTextWindow.fReset();
        this.mVectorTextWindow.fReset();

        //console.log("end fRestart()");
    };

    //==============================================================================================
    // fUpdateBallAndBricks() updates the position of the ball, check for collisions with walls,
    // and with bricks, and animates bricks
    //==============================================================================================
    game2D.fUpdateBallAndBricks = function(canvas, ctx, timePerFrame)
    {
        var brick;
        if(this.mGameState != GAMESTATE_PLAY) return;
        if(this.mBallIsOnPaddle) return;

        this.mPaddleSpeed = 0.0;
        // handle KEYS for browser interaction
        if(37 in gKeysDown)             // LEFT
        {
            this.mPaddleSpeed = -0.3*timePerFrame;
            this.mPaddleX += this.mPaddleSpeed;
            if(this.mPaddleX - this.mPaddleWidth < this.mPlayGroundMin.x)
            {
                this.mPaddleX = this.mPlayGroundMin.x + this.mPaddleWidth;
            }
        }
        if(39 in gKeysDown)             // RIGHT
        {
            this.mPaddleSpeed = 0.3*timePerFrame;
            this.mPaddleX += this.mPaddleSpeed;
            if(this.mPaddleX + this.mPaddleWidth > this.mPlayGroundMax.x)
            {
                this.mPaddleX = this.mPlayGroundMax.x - this.mPaddleWidth;
            }
        }

        // handle touch screen swipes for tablets and phones
        if(canvas.mSamObj.mLeftMouseIsDown)
        {
            var deltax = canvas.mSamObj.mMouseCoordX - canvas.mSamObj.mPrevMouseCoordX;
            this.mPaddleSpeed = 0.5 * deltax;
            this.mPaddleX += this.mPaddleSpeed;
            if(this.mPaddleX + this.mPaddleWidth > this.mPlayGroundMax.x)
            {
                this.mPaddleX = this.mPlayGroundMax.x - this.mPaddleWidth;
            }
            if(this.mPaddleX - this.mPaddleWidth < this.mPlayGroundMin.x)
            {
                this.mPaddleX = this.mPlayGroundMin.x + this.mPaddleWidth;
            }

            // these two lines make sure that we do not move the paddle again based on the same touch/swipe
            canvas.mSamObj.mPrevMouseCoordX = canvas.mSamObj.mMouseCoordX;
            canvas.mSamObj.mPrevMouseCoordY = canvas.mSamObj.mMouseCoordY;
        }

        // lazy collision detection -- just add the ball velocity, and check for collision
        var speed = this.mBallSpeedPerMilliSecond * timePerFrame;

        this.mBallPos.x += this.mBallDir.x * speed;
        this.mBallPos.y += this.mBallDir.y * speed;

        var radius = this.mBallRadius;
        //========= collision detection against the walls =============
        if(this.mBallPos.x + radius >= this.mPlayGroundMax.x && this.mBallDir.x > 0)
        {
            this.mBallDir.x = -this.mBallDir.x;
            this.mBallPos.x = this.mPlayGroundMax.x - radius;
        }
        else if(this.mBallPos.x - radius <= this.mPlayGroundMin.x && this.mBallDir.x < 0)
        {
            this.mBallDir.x = -this.mBallDir.x;
            this.mBallPos.x = this.mPlayGroundMin.x;
        }
        if(this.mBallPos.y + radius >= this.mPlayGroundMax.y && this.mBallDir.y > 0)
        {
            this.mBallDir.y = -this.mBallDir.y;
            this.mBallPos.y = this.mPlayGroundMax.y - radius;
        }
        else if(this.mBallPos.y - radius <= this.mPlayGroundMin.y && this.mBallDir.y < 0)
        {
            this.mBallDir.y = -this.mBallDir.y;
            this.mBallPos.y = this.mPlayGroundMin.y + radius;
        }
        //=============================================================

        // look at the direction of the ball to determine which sides to check collision with
        var x, y, idx_x, idx_y;
        // check for collision in y-direction first
        x = this.mBallPos.x;
        y = this.mBallPos.y + (this.mBallDir.y > 0.0 ? + radius : -radius);
        idx_x = Math.round(-0.5 + (x - this.mStartX) / this.mBrickWidth);       // Math.ceil() does not work here since it...
        idx_y = Math.round(-0.5 + (y - this.mStartY) / this.mBrickHeight);      // ...always ceils towards zero (not good for neg numbers)
        if(idx_y>= 0 && idx_y < this.mNumBricksY && idx_x >= 0 && idx_x < this.mNumBricksX)
        {
            brick = this.mBricks[idx_x + this.mNumBricksX*idx_y];
            if(brick.mCollisionActive)
            {
                brick.mCollisionActive = false;
                this.mNumActiveBricks--;
                brick.mIsDisappearing = true;
                brick.mTimer.fStart();
                this.mBallDir.y = -this.mBallDir.y;
            }
        }

        // then check for collision in x-direction
        x = this.mBallPos.x + (this.mBallDir.x > 0.0 ? + radius : -radius);
        y = this.mBallPos.y;
        idx_x = Math.round(-0.5 + (x - this.mStartX) / this.mBrickWidth);       // Math.ceil() does not work here since it...
        idx_y = Math.round(-0.5 + (y - this.mStartY) / this.mBrickHeight);      // ...always ceils towards zero (not good for neg numbers)
        if(idx_y>= 0 && idx_y < this.mNumBricksY && idx_x >= 0 && idx_x < this.mNumBricksX)
        {
            brick = this.mBricks[idx_x + this.mNumBricksX*idx_y];
            if(brick.mCollisionActive)
            {
                brick.mCollisionActive = false;
                this.mNumActiveBricks--;
                brick.mIsDisappearing = true;
                brick.mTimer.fStart();
                this.mBallDir.x = -this.mBallDir.x;
            }
        }

        // collision against paddle
        // first check so ball moves in the right y-direction AND that we have collision in in Y
        var penetration = this.mBallPos.y + this.mBallRadius - (this.mPaddleY - this.mPaddleHeight);
//        if(this.mBallDir.y >=0 && this.mBallPos.y + this.mBallRadius  >= this.mPaddleY - this.mPaddleHeight)
        if(this.mBallDir.y >=0 && penetration >=0.0)
        {
            var paddle_w = this.mPaddleWidth + this.mPaddleHeight*0.5;  // let half of the rounded corners mean hit!
            if(this.mBallPos.x >= this.mPaddleX - paddle_w && this.mBallPos.x <= this.mPaddleX + paddle_w)
            {
                // generate a new (normalized) direction based on where the ball lands on the paddle
                var angle = (this.mBallPos.x - this.mPaddleX)/this.mPaddleWidth * 0.25 * Math.PI;   // from -45 degress to +45 degress
                this.mBallDir.x = Math.sin(angle);
                this.mBallDir.y = -Math.cos(angle);
                // move the ball away from the paddle with as much as it "penetrated" the paddle
                this.mBallPos.x += this.mBallDir.x * penetration / this.mBallDir.y;
                this.mBallPos.y += penetration;
            }
            else
            {
                // we have lost the ball
                this.mBallIsOnPaddle = true;
                this.mBallPos.set(this.mPaddleX, this.mPaddleY - this.mPaddleHeight - this.mBallRadius);
                this.mClickToStartTextWindow.fStartSmoothIn();
            }
        }
    };

    // helper function: initialize the size etc of brick, and brick area
    game2D.fInitBrickData = function()
    {
        const side_fraction = 0.1;
        const top_fraction = 0.1;
        const height_fraction = 0.3;
        var w = this.mPlayGroundMax.x - this.mPlayGroundMin.x;
        var h = this.mPlayGroundMax.y - this.mPlayGroundMin.y;

        // compute start y, end y, and brick height
        this.mStartY = Math.round( top_fraction * h + this.mPlayGroundMin.y);
        this.mEndY = this.mStartY + Math.round( height_fraction * h );      // will get updated so each brick has same integer height
        this.mBrickHeight =  Math.round((this.mEndY - this.mStartY) / this.mNumBricksY);    // fix integer brick height
        this.mEndY = this.mStartY + this.mNumBricksY * this.mBrickHeight;

        // compute start x, end x, and brick width
        this.mStartX = Math.round( this.mPlayGroundMin.x + side_fraction * w );
        this.mEndX   = Math.round( this.mPlayGroundMax.x - side_fraction * w );
        this.mBrickWidth = Math.ceil( (this.mEndX - this.mStartX) / this.mNumBricksX );
        var total_brick_width = this.mBrickWidth * this.mNumBricksX;
        this.mStartX = Math.round((this.mPlayGroundMax.x - this.mPlayGroundMin.x - total_brick_width)*0.5 + this.mPlayGroundMin.x);
        this.mEndX = this.mStartX + total_brick_width;

        var num_bricks_x = this.mNumBricksX;
        var num_bricks_y = this.mNumBricksY;
        var idx = 0;
        var rgb;
        // precompute the colors (much faster than doing it inside the drawing loop)
        // also looks like saving the colors in hex-format (e.g, "#ff2080") is faster (TODO: double check if true)
        for(var y=0; y < num_bricks_y; y++)
        {
            for(var x=0; x < num_bricks_x; x++)
            {
                idx = x + y*num_bricks_x;
                var brick = this.mBricks[idx];
                rgb = (brick.mR<<16) | (brick.mG<<8) | brick.mB;
                this.mBricks[idx].mFillStyle = "#" + rgb.toString(16);
//                this.mBricks[idx].mFillStyle = "rgb(" + brick.mR + "," + brick.mG + "," + brick.mB + ")";

                rgb = (Math.min(255, brick.mR+50)<<16) | (Math.min(255, brick.mG+50)<<8) | Math.min(255, brick.mB+50);
                this.mBricks[idx].mLightStrokeStyle = "#" + rgb.toString(16);
//                this.mBricks[idx].mLightStrokeStyle = "rgb(" + Math.min(255, brick.mR+50) + "," + Math.min(255, brick.mG+50) + "," + Math.min(255, brick.mB+50) + ")";

                rgb = (Math.max(0, brick.mR-50)<<16) | (Math.max(0, brick.mG-50)<<8) | Math.max(0, brick.mB-50);
                this.mBricks[idx].mDarkStrokeStyle = "#" + rgb.toString(16);
//                this.mBricks[idx].mDarkStrokeStyle = "rgb(" + Math.max(0, brick.mR-50) + "," + Math.max(0, brick.mG-50) + "," + Math.max(0, brick.mB-50) + ")";
            }
        }
    };

    // helper function: render the ball...
    game2D.fRenderBall = function(canvas, ctx)
    {
        if(this.mBallIsOnPaddle)
        {
            this.mBallPos.set(this.mPaddleX, this.mPaddleY - this.mPaddleHeight - this.mBallRadius);
        }

        var x0 = this.mBallPos.x;
        var y0 = this.mBallPos.y;
        ctx.beginPath();
        ctx.arc(x0, y0, this.mBallRadius, 0.0, 2.0*Math.PI, false);
        ctx.fillStyle = "rgb(100,100,100)";
        ctx.fill();
    };

    // helper function: render the paddle...
    game2D.fRenderPaddle = function(canvas, ctx)
    {
        var lingrad = ctx.createLinearGradient(0,this.mPaddleY-this.mPaddleHeight, 0, this.mPaddleY + this.mPaddleHeight);
        lingrad.addColorStop(0.00, "#eeeeff");
        lingrad.addColorStop(0.50, "#bbbbcc");
        lingrad.addColorStop(0.51, "#888899");
        lingrad.addColorStop(1.00, "#222233");
        ctx.fillStyle = lingrad;

        ctx.beginPath();
        ctx.arc(this.mPaddleX - this.mPaddleWidth, this.mPaddleY, this.mPaddleHeight, 0.5*Math.PI, 1.5*Math.PI, false);
        ctx.arc(this.mPaddleX + this.mPaddleWidth, this.mPaddleY, this.mPaddleHeight, 1.5*Math.PI, 0.5*Math.PI, false);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.arc(this.mPaddleX - this.mPaddleWidth, this.mPaddleY, this.mPaddleHeight, 0.5*Math.PI, 1.5*Math.PI, false);
        ctx.arc(this.mPaddleX + this.mPaddleWidth, this.mPaddleY, this.mPaddleHeight, 1.5*Math.PI, 0.5*Math.PI, false);
        ctx.closePath();
        ctx.strokeStyle = "rgb(100,100,100)";
        ctx.stroke();

        if(this.mPaddleSpeed > 0)
        {
            samRenderLinePixelCoordinates(ctx, this.mPaddleX + this.mPaddleWidth, this.mPaddleY,
                                          this.mPaddleX + this.mPaddleWidth + this.mPaddleSpeed*10, this.mPaddleY,
                                          "rgb(50,50,50)", 1.0, true, false, 10, 5);
        }
        else if(this.mPaddleSpeed < 0)
        {
            samRenderLinePixelCoordinates(ctx, this.mPaddleX - this.mPaddleWidth, this.mPaddleY,
                this.mPaddleX - this.mPaddleWidth + this.mPaddleSpeed*10, this.mPaddleY,
                "rgb(50,50,50)", 1.0, true, false, 10, 5);
        }

    };

    // helper function: render all the active bricks...
    game2D.fRenderBricks = function(canvas, ctx)
    {
        var num_bricks_x = this.mNumBricksX;
        var num_bricks_y = this.mNumBricksY;
        var sx = this.mStartX;
        var sy = this.mStartY;
        var brick_w = this.mBrickWidth;
        var brick_h = this.mBrickHeight;
        var bsx, bsy, bex, bey;

        ctx.lineWidth = 1.0;
        var idx;
        for(var y=0; y < num_bricks_y; y++)
        {
            bsy = sy + 0.5 + y * brick_h;
            bey = bsy + brick_h - 1.0;
            for(var x=0; x < num_bricks_x; x++)
            {
                idx = x + y*num_bricks_x;
                bsx = sx + 0.5 + x * brick_w;
                bex = bsx + brick_w - 1.0;
                var brick = this.mBricks[idx];
                if(brick.mCollisionActive)
                {
                    // fill the brick
                    ctx.fillStyle = brick.mFillStyle;
                    ctx.beginPath();
                    ctx.moveTo(bsx, bsy);
                    ctx.lineTo(bex, bsy);
                    ctx.lineTo(bex, bey);
                    ctx.lineTo(bsx, bey);
                    ctx.fill();
                    // draw lines around the brick (lighter color upper left, and darker color lower right)
                    ctx.strokeStyle = brick.mLightStrokeStyle;
                    ctx.beginPath();
                    ctx.moveTo(bsx, bey);
                    ctx.lineTo(bsx, bsy);
                    ctx.lineTo(bex, bsy);
                    ctx.stroke();
                    ctx.strokeStyle = brick.mDarkStrokeStyle;
                    ctx.beginPath();
                    ctx.moveTo(bex, bsy);
                    ctx.lineTo(bex, bey);
                    ctx.lineTo(bsx, bey);
                    ctx.stroke();
                }
                else if(brick.mIsDisappearing)
                {
                    var t = brick.mTimer.fGetInterpolatedTime();
                    var cx = (bsx + bex)*0.5;
                    var cy = (bsy + bey)*0.5;
                    var sidex = bex - cx;
                    var sidey = bey - cy;
                    var x1 = cx - (1.0-t)*sidex;
                    var x2 = cx + (1.0-t)*sidex;
                    var y1 = cy - (1.0-t)*sidey;
                    var y2 = cy + (1.0-t)*sidey;

                    // fill the brick
                    ctx.fillStyle = brick.mFillStyle;
                    ctx.beginPath();
                    ctx.moveTo(x1, y1);
                    ctx.lineTo(x2, y1);
                    ctx.lineTo(x2, y2);
                    ctx.lineTo(x1, y2);
                    ctx.fill();
                    // draw lines around the brick (lighter color upper left, and darker color lower right)
                    ctx.strokeStyle = brick.mLightStrokeStyle;
                    ctx.beginPath();
                    ctx.moveTo(x1, y2);
                    ctx.lineTo(x1, y1);
                    ctx.lineTo(x2, y1);
                    ctx.stroke();
                    ctx.strokeStyle = brick.mDarkStrokeStyle;
                    ctx.beginPath();
                    ctx.moveTo(x2, y1);
                    ctx.lineTo(x2, y2);
                    ctx.lineTo(x1, y2);
                    ctx.stroke();
                    if(brick.mTimer.fIsDone())
                    {
                        brick.mIsDisappearing = false;
                    }
                }
            }
        }
    };

    // helper function: render all the active bricks...
    game2D.fRenderBorders = function(canvas, ctx)
    {
        ctx.fillStyle = "rgb(190,190,190)";
        var w = this.mPlayGroundMax.x - this.mPlayGroundMin.x;
        var h = this.mPlayGroundMax.y - this.mPlayGroundMin.y;
        ctx.fillRect(this.mPlayGroundMin.x, this.mPlayGroundMin.y, w, h);

        // TODO: do with linear gradient and polyfill?!
        ctx.lineWidth = 1.0;
        for(var q=0; q<8; q++)
        {
            var x0 = this.mPlayGroundMin.x + q;
            var x1 = this.mPlayGroundMax.x - q;
            var y0 = this.mPlayGroundMin.y + q;
            var y1 = this.mPlayGroundMax.y - q;
            var grey = 255 - q*8;
            ctx.strokeStyle = "rgb(" + grey + "," + grey + "," + grey  + ")";
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y0);
            ctx.lineTo(x1, y1);
            ctx.lineTo(x0, y1);
            ctx.closePath();
            ctx.stroke();
        }
    };

    // helper function: render Welcome "window" and check if we clicked/touched to continue...
    game2D.fRenderAndHandleWelcome = function(canvas, ctx)
    {
        var r = this.mWelcomeTextWindow.fRender(canvas, ctx);
        if(r.needsPostRedisplay)
        {
            this.fPostRedisplay(true);
            samSafeRequestAnimFrame(samBigRenderLoop);
        }

        if(this.mGameState != GAMESTATE_WELCOME) return;

        if(this.mClickedTouchedAndReleased)         // user clicked (i.e., down and then up?)
        {
            this.mWelcomeTextWindow.fStartSmoothOut();
            this.mGameState = GAMESTATE_PLAY;
            this.fPostRedisplay(true);              // time to start rendering new frames
            samSafeRequestAnimFrame(samBigRenderLoop);
            this.mClickedTouchedAndReleased = false;
            this.mClickToStartTextWindow.fStartSmoothIn();
        }
    };

    game2D.fRenderAndHandleSpeedup = function(canvas, ctx)
    {
        var r = this.mSpeedupTextWindow.fRender(canvas, ctx);
        if(r.needsPostRedisplay)
        {
            this.fPostRedisplay(true);
            samSafeRequestAnimFrame(samBigRenderLoop);
        }

        if(this.mGameState != GAMESTATE_SPEEDUP) return;

        if(this.mClickedTouchedAndReleased)
        {
            this.mBallIsFaster = true;
            this.mClickedTouchedAndReleased = false;
            this.mBallSpeedPerMilliSecond *= 1.5;
            this.mGameState = GAMESTATE_PLAY;
            this.fPostRedisplay(true);
            samSafeRequestAnimFrame(samBigRenderLoop);
            this.mSpeedupTextWindow.fStartSmoothOut();
        }
    };

    game2D.fRenderAndHandleDone = function(canvas,ctx)
    {
        var r = this.mDoneTextWindow.fRender(canvas, ctx);
        if(r.needsPostRedisplay)
        {
            this.fPostRedisplay(true);
            samSafeRequestAnimFrame(samBigRenderLoop);
        }

        if(this.mGameState != GAMESTATE_DONE) return;

        if(this.mClickedTouchedAndReleased)
        {
            this.fRestart();
            this.mClickedTouchedAndReleased = false;
            this.mGameState = GAMESTATE_WELCOME;
            this.mDoneTextWindow.fStartSmoothOut();
            this.mWelcomeTextWindow.fStartSmoothIn();
        }
    };

    // helper function: render extra stuff during play
    game2D.fRenderAndHandlePlay = function(canvas, ctx)
    {
        var boxdim = this.mVectorTextWindow.fRender(canvas, ctx);      // this may need to be rendered if GAMESTATE_SPEEDUP

        if(this.mGameState != GAMESTATE_PLAY) return;


       this.mClickToStartTextWindow.fRender(canvas, ctx);

       if(this.mClickToStartTextWindow.fGetState() == SAM_TEXT_WINDOW_MIDDLE && this.mBallIsOnPaddle && !this.mClickedTouchedAndReleased) return;      // pauses the rendering! (waits until mouse click)

        this.fPostRedisplay(true);
        samSafeRequestAnimFrame(samBigRenderLoop);


        if(this.mBallIsOnPaddle)
        {
            this.mClickToStartTextWindow.fRender(canvas, ctx);
            if(this.mClickedTouchedAndReleased)
            {
                this.mBallIsOnPaddle = false;
                this.mClickedTouchedAndReleased = false;
                this.mClickToStartTextWindow.fStartSmoothOut();
            }
        }


        if(this.mNumActiveBricks <= this.mNumBricksX*this.mNumBricksY - 2) // after you've taken 2 bricks, show the help text for vectors
        {
            if(this.mVectorTextWindow.fGetState() == SAM_TEXT_WINDOW_BEFORE)
            {
                this.mVectorTextWindow.fStartSmoothIn();
            }

            // render the vector of the ball, i.e., its velocity
            var speed = this.mBallSpeedPerMilliSecond * 250.0;        // vector per 250 ms
            var x0 = this.mBallPos.x;
            var y0 = this.mBallPos.y;
            var x1 = x0 + this.mBallDir.x * speed;
            var y1 = y0 + this.mBallDir.y * speed;
            // render the arrow == the vector
            samRenderLinePixelCoordinates(ctx, x0, y0, x1, y1, "rgb(50,50,50)", 1.0, true, false, 10, 5);

            // render a subtle line from the box to the center of the vector
            var y = (boxdim.sy+boxdim.ey)*0.5;
            if(this.mBallPos.x < boxdim.ex)
            {
                if(this.mBallPos.y < y) y = boxdim.sy;
                else y = boxdim.ey;
            }
            // render a subtle line from the help text box to the center of the vector
            samRenderLinePixelCoordinates(ctx, boxdim.ex, y, (x0+x1)*0.5, (y0+y1)*0.5,
                "rgb(150,150,150)", 1.0, false, true, 10, 5);

        }
        if(this.mNumActiveBricks <= this.mNumBricksX*this.mNumBricksY - 6) // after you've taken 6 bricks, show the help text for vectors
        {
            if(!this.mBallIsFaster)
            {
                this.mGameState = GAMESTATE_SPEEDUP;
                this.mSpeedupTextWindow.fStartSmoothIn();
            }
        }
        if(this.mNumActiveBricks <= 0)
        {
            this.mGameState = GAMESTATE_DONE;
            this.mDoneTextWindow.fStartSmoothIn();
            this.mVectorTextWindow.fStartSmoothOut();
        }
    };

    // helper function: render vectors and help text etc, depending on state of the "game"
    game2D.fRenderVectorsAndHelpTexts = function(canvas, ctx)
    {
        // these functions only renders stuff if visible (i.e., alpha > 0.0)
        this.fRenderAndHandleWelcome(canvas, ctx);
        this.fRenderAndHandlePlay(canvas, ctx);
        this.fRenderAndHandleSpeedup(canvas, ctx);
        this.fRenderAndHandleDone(canvas,ctx);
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
