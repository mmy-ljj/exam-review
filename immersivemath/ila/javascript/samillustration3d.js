///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Str�m and Tomas Akenine-M�ller
///////////////////////////////////////////////////////////////////////////////////////////////
// the SamIllustration3DObj
// - a class for doing simple 2D interactive illustrations
// - this class is designed around the concept of a list of 1D coordinates
// - 2D points can be formed from two of these 1D coordinates
// - and other objects (e.g., arrows) can be created from such 2D points
// - and some of the 2D points can be moved by the user
///////////////////////////////////////////////////////////////////////////////////////////////

// function constants for creating new 1D values out of two existing 1D values
// add more functions here as needed...
const SAM_FUNC_NONE                   = 0;
const SAM_FUNC_ADD                    = 1;
const SAM_FUNC_SUB                    = 2;
const SAM_FUNC_MUL                    = 3;
const SAM_FUNC_SIGN_OF_A_TIMES_B      = 4;
const SAM_FUNC_NEG_SIGN_OF_A_TIMES_B  = 5;
const SAM_FUNC_MEAN                   = 6;
const SAM_FUNC_DIV                    = 7;
const SAM_FUNC_SQRT                   = 8;          // this is actually a unary operation, i.e., only one operand
const SAM_FUNC_BOOLEAN_IS_POSITIVE    = 9;          // returns 1.0 if the value1 is >=0, else 0.0
const SAM_FUNC_COPY                   = 10;         // makes it possible to simply copy one value from one 1D value to another (and change mCanMove)
const SAM_FUNC_FONT_HEIGHT            = 11;         // don't use this directly -- use fCreateFontHeight1DIdx() instead
const SAM_FUNC_FONT_WIDTH             = 12;         // don't use this directly -- use fCreateFontWidth1DIdx() instead
const SAM_FUNC_COSINE                 = 13;         // also unary operation, i.e., return cosine of the first parameter
const SAM_FUNC_SINE                   = 14;         // also unary operation, i.e., return sine of the first parameter
const SAM_FUNC_ATAN2                  = 15;
const SAM_FUNC_ABS                    = 16;         // also unary operation, i.e., returns abs of the first parameter

// constants for different types of 2D and 3D render objects (to get a kind of object orientation)
const SAM_OBJECT_TYPE_2D_LINE                         = 0;
const SAM_OBJECT_TYPE_CIRCLE_2D                       = 1;
const SAM_OBJECT_TYPE_2D_POLYGON                      = 2;
const SAM_OBJECT_TYPE_TEXT_2D                         = 3;
const SAM_OBJECT_TYPE_SVG                             = 4;
const SAM_OBJECT_TYPE_ARC                             = 5;
const SAM_OBJECT_TYPE_PIXEL_EQUATION                  = 6;
const SAM_OBJECT_TYPE_IMAGE                           = 7;
const SAM_OBJECT_TYPE_TRANSFORMED_IMAGE               = 8;
const SAM_OBJECT_TYPE_2D_SINUS                        = 9;
const SAM_OBJECT_LINEAR_COMBINATION_OF_IMAGES         = 10;
const SAM_OBJECT_TYPE_THREE_WEIGHTS                   = 11;
const SAM_OBJECT_TYPE_3D_LINE                         = 1000;
const SAM_OBJECT_TYPE_3D_POLYGON                      = 1001;   // convex, planar polygon...
const SAM_OBJECT_TYPE_3D_POLYGON_DEPTH_CUE_LINES      = 1002;   // convex, planar polygon with depth cue lines
const SAM_OBJECT_TYPE_3D_POLYGON_DEPTH_CUE_LINES_BOOL = 1003;   // convex, planar polygon with depth cue lines
const SAM_OBJECT_TYPE_3D_CIRCLE                       = 1004;   // circle, or arc, filled or not... (tessellated into lines)
const SAM_OBJECT_TYPE_3D_SIMPLE_CIRCLE                = 1005;   // always full circle, pointing towards the viewer
const SAM_OBJECT_TYPE_3D_TEXT                         = 1006;   // 2D text with relation to a 3D position, projected to 2D
const SAM_OBJECT_TYPE_3D_PIXEL_EQUATION               = 1007;   // place 2D text based on 3D coords
const SAM_OBJECT_TYPE_3D_BLACK_PIXEL                  = 1008;   // single black pixel to maximize speed
const SAM_OBJECT_TYPE_3D_POINT_CLOUD                  = 1009;   // point cloud of black pixels to maximize speed
// some different configurations/alignment for writing out text/latex
const SAM_EQUATION_ALIGN_TYPE_NORMAL              = 0;
const SAM_EQUATION_ALIGN_TYPE_WRT_TWO_1D_INDICES  = 1;
const SAM_EQUATION_ALIGN_TYPE_AT_VECTOR_END_POINT = 2;
const SAM_EQUATION_ALIGN_TYPE_WRT_LINE            = 3;
const SAM_EQUATION_ALIGN_TYPE_ANGLE               = 4;
///////////////////////////////////////////////////////////////////////////////////////////////
// event handling for SamIllustration3DObj
///////////////////////////////////////////////////////////////////////////////////////////////

//var debug_current_event = "";

// a few global variables...
var gHasLoaded = 2;
var gKeysDown = {};         // global array for key strokes -- these are global so anyone can read off the keystrokes
var gFontSizeInPixels = 16; // TODO: need to make this adjustable...
var gYoutubeIconImage;

function samMainSetup()
{
    // console.log("############# add key events ###############")
    // the following functions are global keydown and keyup functions: common practice to do like this.
    addEventListener("keydown", function (e) { gKeysDown[e.keyCode] = true; }, false);
    addEventListener("keyup",   function (e) { delete gKeysDown[e.keyCode]; }, false);

    samSetupPreferences();      // testing for now

    gYoutubeIconImage = new Image();                           // create HTML5 image object
    //gYoutubeIconImage.src = "../images/YouTube_light_icon.png";      // make sure it gets loaded....
    gYoutubeIconImage.src = "../images/YouTube_dark_icon.png";      // make sure it gets loaded....


/*
    var ahrefs = document.getElementsByTagName('a');
    for (var q = 0; q < ahrefs.length; q++)
    {
        ahrefs[q].addEventListener("mousedown", samClickingAHREF, false);
    }
    */
}

/*
function samClickingAHREF(e)
{
    if (!e) e = event;
    //    e.preventDefault();
    console.log("Mousedown on <a href> : ");
}
*/

// e.currentTarget is the canvas from which the event comes from!
function samIllustration3DMouseXY(e)
{
    //debug_current_event = "Event: mouse xy";
    if (!e) e = event;
    e.preventDefault();
    var canvas = e.currentTarget;
    var samobj = canvas.mSamObj;
    samobj.mPrevMouseCoordX = samobj.mMouseCoordX;
    samobj.mPrevMouseCoordY = samobj.mMouseCoordY;
    samobj.mMouseCoordX = e.pageX - (canvas.offsetLeft + canvas.offsetParent.offsetLeft);
    samobj.mMouseCoordY = e.pageY - (canvas.offsetTop + canvas.offsetParent.offsetTop);
    
    samobj.mSamIllustration3DObj.fMoveInteractionPoint();

    // this is how we safely request for rendering of the scene...
    samobj.mSamIllustration3DObj.fPostRedisplay(true);
    samSafeRequestAnimFrame(samBigRenderLoop);
}

function samIllustration3DTouchXY(e)
{
    debug_current_event = "Event: touch xy";
    if (!e) e = event;
    var canvas = e.currentTarget;
    var samobj = canvas.mSamObj;
    e.preventDefault();
    samobj.mPrevMouseCoordX = samobj.mMouseCoordX;
    samobj.mPrevMouseCoordY = samobj.mMouseCoordY;


    var ex, ey;
    if(e.targetTouches.length == 1)
    {
        ex = e.targetTouches[0].pageX;
        ey = e.targetTouches[0].pageY;
        samobj.mLeftMouseIsDown = 1;
        samobj.mRightMouseDown = 0;
    }
    else // two or more touches
    {
        ex = (e.targetTouches[0].pageX + e.targetTouches[1].pageX) * 0.5;
        ey = (e.targetTouches[0].pageY + e.targetTouches[1].pageY) * 0.5;
        samobj.mLeftMouseIsDown = 0;
        samobj.mRightMouseDown = 1;
    }
    samobj.mMouseCoordX = ex - (canvas.offsetLeft + canvas.offsetParent.offsetLeft);
    samobj.mMouseCoordY = ey - (canvas.offsetTop + canvas.offsetParent.offsetTop);


    samobj.mSamIllustration3DObj.fMoveInteractionPoint();

    // this is how we safely request for rendering of the scene...
    samobj.mSamIllustration3DObj.fPostRedisplay(true);
    samSafeRequestAnimFrame(samBigRenderLoop);
}

function samIllustration3DMouseUp(e)
{
    //debug_current_event = "Event: mouse up";
    if (!e) e = event;
    var canvas;
    if(e.currentTarget) canvas = e.currentTarget;
    else canvas = e.srcElement;
    //var canvas = e.srcElement;                                  // hack! This is the canvas... for mouseUp TODO: should be e.currentTarget???
    //var canvas = e.currentTarget;                                  // hack! This is the canvas... for mouseUp TODO: should be e.currentTarget???
    var samobj = canvas.mSamObj;
    samobj.mLeftMouseIsDown  = 0;
    samobj.mRightMouseIsDown = 0;
    samobj.mPressedOn2DPointIdx = -1;                                 // no point is pressed on any longer
    samobj.mPressedOn3DPointIdx = -1;
    samobj.mMouseCoordX = e.pageX - (canvas.offsetLeft + canvas.offsetParent.offsetLeft);
    samobj.mMouseCoordY = e.pageY - (canvas.offsetTop + canvas.offsetParent.offsetTop);
    // make sure we have no delta X and delta Y on mouse movement
    samobj.mPrevMouseCoordX = samobj.mMouseCoordX;
    samobj.mPrevMouseCoordY = samobj.mMouseCoordY;

    // check for clicking on the camera icon
    samobj.mSamIllustration3DObj.fCheckCameraIconClick();

    // this is how we safely request for rendering of the scene...
    samobj.mSamIllustration3DObj.fPostRedisplay(true);
    samSafeRequestAnimFrame(samBigRenderLoop);
}

function samIllustration3DTouchUp(e)
{
    //debug_current_event = "Event: touch up";
    if (!e) e = event;
    var canvas = e.currentTarget;
    var samobj = canvas.mSamObj;
    e.preventDefault();
    samobj.mLeftMouseIsDown = 0;
    samobj.mRightMouseIsDown = 0;
    samobj.mPressedOn2DPointIdx = -1;                                 // no point is pressed on any longer
    samobj.mPressedOn3DPointIdx = -1;
    samobj.mMouseCoordX = e.pageX - (canvas.offsetLeft + canvas.offsetParent.offsetLeft);
    samobj.mMouseCoordY = e.pageY - (canvas.offsetTop + canvas.offsetParent.offsetTop);
    // make sure we have no delta X and delta Y on mouse movement
    samobj.mPrevMouseCoordX = samobj.mMouseCoordX;
    samobj.mPrevMouseCoordY = samobj.mMouseCoordY;

    // check for clicking on the camera icon
    samobj.mSamIllustration3DObj.fCheckCameraIconClick();

    // this is how we safely request for rendering of the scene...
    samobj.mSamIllustration3DObj.fPostRedisplay(true);
    samSafeRequestAnimFrame(samBigRenderLoop);
}

function samIllustration3DMouseDown(e)
{
    //debug_current_event = "Event: mouse down";
    if (!e) e = window.event;
    var canvas = e.currentTarget;
    var samobj = canvas.mSamObj;

    // only allow one mouse to be down at a time
    samobj.mLeftMouseIsDown  = 0;
    samobj.mRightMouseIsDown = 0;

    // handle incompatibilities between browsers
    if(e.which)
    {
        if(e.which <= 1)  samobj.mLeftMouseIsDown  = 1;  // left mouse is 1
        else              samobj.mRightMouseIsDown = 1;  // let all other buttons works as right button
    }
    else if(e.button)
    {
        if(e.button <= 1) samobj.mLeftMouseIsDown  = 1;  // left mouse is 1
        else              samobj.mRightMouseIsDown = 1;  // let all other buttons works as right button
    }

    //console.log(" MOUSE --> left: " + samobj.mLeftMouseIsDown + "  right: " + samobj.mRightMouseIsDown);

    samobj.mMouseCoordX = e.pageX - (canvas.offsetLeft + canvas.offsetParent.offsetLeft);
    samobj.mMouseCoordY = e.pageY - (canvas.offsetTop + canvas.offsetParent.offsetTop);
    // make sure we have no delta X and delta Y on mouse movement
    samobj.mPrevMouseCoordX = samobj.mMouseCoordX;
    samobj.mPrevMouseCoordY = samobj.mMouseCoordY;

    samobj.mSamIllustration3DObj.fFindInteractionPoint();
    samobj.mSamIllustration3DObj.fMoveInteractionPoint();

    // this is how we safely request for rendering of the scene...
    samobj.mSamIllustration3DObj.fPostRedisplay(true);
    samSafeRequestAnimFrame(samBigRenderLoop);
}

function samIllustration3DTouchDown(e)
{
    //debug_current_event = "Event: touch down";
    if (!e) e = event;
    var canvas = e.currentTarget;
    var samobj = canvas.mSamObj;
    // only allow one mouse to be down at a time
    samobj.mLeftMouseIsDown  = 0;
    samobj.mRightMouseIsDown = 0;

    var ex, ey;
    if(e.targetTouches.length == 1)     // only one finger --> same as left mouse
    {
        samobj.mLeftMouseIsDown = 1;
        ex = e.targetTouches[0].pageX;
        ey = e.targetTouches[0].pageY;
    }
    else                                // two or more fingers sown --> same as right mouse
    {
        samobj.mRightMouseIsDown = 1;
        ex = (e.targetTouches[0].pageX + e.targetTouches[1].pageX)*0.5;
        ey = (e.targetTouches[0].pageY + e.targetTouches[1].pageY)*0.5;
    }

    samobj.mMouseCoordX = ex - (canvas.offsetLeft + canvas.offsetParent.offsetLeft);
    samobj.mMouseCoordY = ey - (canvas.offsetTop + canvas.offsetParent.offsetTop);
    // make sure we have no delta X and delta Y on mouse movement
    samobj.mPrevMouseCoordX = samobj.mMouseCoordX;
    samobj.mPrevMouseCoordY = samobj.mMouseCoordY;
    samobj.mSamIllustration3DObj.fFindInteractionPoint();
    samobj.mSamIllustration3DObj.fMoveInteractionPoint();

    // this is how we safely request for rendering of the scene...
    samobj.mSamIllustration3DObj.fPostRedisplay(true);
    samSafeRequestAnimFrame(samBigRenderLoop);
}

// "constructor" for SamIllustration3DObj
function SamIllustration3DObj(canvas, minXsquares, minYsquares, maxXsquares, maxYsquares, bRenderCoordSystem,
                        minXcoord, minYcoord, maxXcoord, maxYcoord, scaleSize)
{
    this.mParentCanvas = canvas;
    //----- stuff for the coordinate system etc:
    this.mLabelPos = 0.25;
    this.mGridSize = 1.0;
    this.mSquareSize = 1.5;
    this.mMinXsquares = minXsquares;
    this.mMinYsquares = minYsquares;
    this.mMaxXsquares = maxXsquares;
    this.mMaxYsquares = maxYsquares;
    this.mRenderCoordSystem = bRenderCoordSystem;
    this.mMinXcoord = minXcoord;
    this.mMinYcoord = minYcoord;
    this.mMaxXcoord = maxXcoord;
    this.mMaxYcoord = maxYcoord;
    this.mDrawableCanvasWidth = 1;
    this.mDrawableCanvasHeight = 1;
    this.mScaleSize = scaleSize;
    this.mVideoLink = "";                       // empty string if we do not have any video

    //-----
    this.mValues1D = [];                        // the list of 1D values that we "create" 2D points for
    this.mOriginalValues1D = [];                // we need a copy of the 2D values, when we do reset
    this.mPoints2D = [];                        // each 2D point consists of two indices into mValues1D
    this.mPoints3D = [];                        // each 3D point consists of three indices into mValues1D
    this.mObjects = [];                         // a list of 2D and 3D objects (e.g., lines, arrows, circles, etc)
    //this.mAnimatedObjects = [];                 // a list of 2D animated objects (lines, arrows, text, circles, etc)
    this.mNumberOfAnimatedEquations = 0;        // keeps track of how many animated equations we have so far
    this.fPostRedisplay(true);                  // means we should render on first frame

    // init class to help with keeping track of frame time, and returning an average FPS
    this.mFrameTimeCounter = new SamFPSCounter();
    this.mFrameTimeCounter.fRestart();

    this.mCameras = [];                          // no 3D cameras is the default. Note: it is an array: one camera per animation step
    this.mDebugCounter = 0;                     // for debugging animations
    this.mIsAnaglyph = 0;                       // Anaglyph is off.
    this.mSortObjectsInDepth = false;           // set to true if you want to get sorted (in depth) rendering, back to front

    this.mInputDictionary = {};                 // this is a map from strings into 1Dvalue-indices that <input>s can use, e.g., for the matrix input

    // add some common constant, so user does not need to create these all the time, see CONST_ZERO, etc
    this.fAdd1DPoint(0.0, false);               //  0.0 == index 0
    this.fAdd1DPoint(1.0, false);               //  1.0 == index 1
    this.fAdd1DPoint(2.0, false);               //  2.0 == index 2
    this.fAdd1DPoint(0.5, false);               //  0.5 == index 3
    this.fAdd1DPoint(-1.0, false);              // -1.0 == index 4
}

const CONST_ZERO       = 0;    // usage: just use them, because they are the indices already
const CONST_ONE        = 1;
const CONST_TWO        = 2;
const CONST_HALF       = 3;
const CONST_MINUS_ONE  = 4;


SamIllustration3DObj.prototype.fReset = function()
{
    var loop = this.mValues1D.length;
    var q;
    for(q=0; q<loop; q++)
    {
        this.mValues1D[q].mValue = this.mOriginalValues1D[q].mValue.slice();        // make a real copy
    }
    loop = this.mCameras.length;
    for(q=0; q<loop; q++)
    {
        this.mCameras[q].fReset();
    }
};

SamIllustration3DObj.prototype.fSetupCameraParameters = function()
{
    var loop = this.mCameras.length;
    // TODO: kind of doing it in the safe and lazy way right now, i.e., compute camera transforms for every animation step
    // TODO: however, we really just need one camera transforms, i.e., the one for mCurrentAnimationStep
    // TODO: can be done with this.fGetCurrentCamera()....
    for(var q=0; q<loop; q++)
    {
        this.mCameras[q].fComputeCameraParameters();
    }
};

// resize function for canvas that contains a SamIllustration3DObj illustration
SamIllustration3DObj.prototype.fResizeCanvas = function()
{
    var canvas = this.mParentCanvas;
    var totalCanvasWidth;    // Total width. Partly will not look as if canvas.
    var totalCanvasHeight;   // Total height. Always "full screen".

    var drawableCanvasWidth;  // Width where it looks possible to draw.
    var drawableCanvasHeight; // Height where it is possible to draw.

    // We have 10% margin on both sides; hence multiply by 0.8
    totalCanvasWidth = 0.8*samGetWindowWidth();

    // Now understand the aspect ratio of the figure.
    var maxX = this.mMaxXsquares;
    var minX = this.mMinXsquares;
    var maxY = this.mMaxYsquares;
    var minY = this.mMinYsquares;

    var diffX = maxX - minX;
    var diffY = maxY - minY;

    if( (diffX / diffY) > (2/0.9))
    {
        // We are wider than 2:0.9 -- make canvas shorter
        // Do not use full height --- but smaller.
        totalCanvasHeight = this.mScaleSize*totalCanvasWidth * (diffY / diffX);
        totalCanvasWidth = this.mScaleSize*totalCanvasWidth;

        // Drawable the same as total.
        drawableCanvasHeight = totalCanvasHeight;
        drawableCanvasWidth = totalCanvasWidth;
    }
    else
    {
        // We are taller than 2:0.9 -- make canvas appear narrower.
        // Full height --- 0.9/2 of the width.
        totalCanvasHeight = this.mScaleSize*totalCanvasWidth * (0.9/2);

        // Drawable width is height times destination aspect ratio
        drawableCanvasWidth = Math.round(totalCanvasHeight * (diffX/diffY));

        // Drawable height is the same as total height
        drawableCanvasHeight = totalCanvasHeight;
    }


    if (gScaleFactor > 1)
    {
        canvas.width  = drawableCanvasWidth*gScaleFactor;
        canvas.height = drawableCanvasHeight*gScaleFactor;
        canvas.style.width = drawableCanvasWidth + "px";
        canvas.style.height = drawableCanvasHeight + "px";
    }
    else
    {
        canvas.width  = drawableCanvasWidth;
        canvas.height = drawableCanvasHeight;
    }

    if(this.mIsAnaglyph)
    {
        this.mCanvasLeft.width = drawableCanvasWidth;
        this.mCanvasLeft.height = drawableCanvasHeight;
        this.mCanvasRight.width = drawableCanvasWidth;
        this.mCanvasRight.height = drawableCanvasHeight;
        // Make sure they are not visible:
        this.mCanvasLeft.style.display = 'none';
        this.mCanvasRight.style.display = 'none';
    }

    this.mDrawableCanvasWidth = drawableCanvasWidth;
    this.mDrawableCanvasHeight = drawableCanvasHeight;


    // some precomputation for faster coord conversion
    this.mDrawableWidthDivX  =  drawableCanvasWidth / (this.mMaxXsquares - this.mMinXsquares);
    this.mDrawableHeightDivY =  drawableCanvasHeight /(this.mMaxYsquares - this.mMinYsquares);
    this.mCanvasOffsetLeft = canvas.offsetLeft;
    this.mCanvasOffsetTop  = canvas.offsetTop;
};

// fPostRedisplay(): set the mPostRedisplay to "request" -- used when you want to request a rendering of the canvas
// args: request is a boolean
SamIllustration3DObj.prototype.fPostRedisplay = function(request)
{
    this.mParentCanvas.mPostRedisplay = request;
};

// fClearCanvas: clear the canvas and draw square grid on top (not done when mSquareSize==0.0)
// args: canvas, context
SamIllustration3DObj.prototype.fClearCanvas = function(canvas, ctx)
{
    var q, xcoord, ycoord;
    var lingrad = ctx.createLinearGradient(0,0,0,canvas.height);
    lingrad.addColorStop(0.0, '#eeeeff');
    lingrad.addColorStop(1.0, '#ffffff');
    ctx.fillStyle = lingrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    var drawableCanvasWidth = this.mDrawableCanvasWidth*gScaleFactor;
    var xstart = (canvas.width - drawableCanvasWidth) * 0.5;

    var distance_between_squares = this.mSquareSize;
    if(distance_between_squares==0.0) return;           // if we set mSquareSize to zero, we do not draw the squares

    var squareDistA = samToPixelCoord(canvas, 0, 0);
    var squareDistB = samToPixelCoord(canvas, distance_between_squares, distance_between_squares);

    var distance_in_pixels = squareDistB.x - squareDistA.x;

    var maxX = this.mMaxXsquares;
    var minX = this.mMinXsquares;
    var maxY = this.mMaxYsquares;
    var minY = this.mMinYsquares;

    var qMinX = Math.ceil(minX / distance_between_squares);
    var qMaxX = Math.floor(maxX / distance_between_squares);
    var qMinY = Math.ceil(minY / distance_between_squares);
    var qMaxY = Math.floor(maxY / distance_between_squares);

    ctx.strokeStyle = "rgb(105, 151, 164)";
    ctx.lineWidth = .25;
    ctx.beginPath();
    for (q = qMinX; q <= qMaxX; q++)
    {
        xcoord = squareDistA.x + q*distance_in_pixels;
        ctx.moveTo(xcoord, 0);
        ctx.lineTo(xcoord, canvas.height);
    }

    for (q = qMinY; q<= qMaxY; q++)
    {
        ycoord = squareDistA.y - q*distance_in_pixels;
        ctx.moveTo(xstart, ycoord);
        ctx.lineTo(xstart + drawableCanvasWidth, ycoord);
    }
    ctx.stroke();
};
// fClearCanvas: clear the canvas and draw square grid on top (not done when mSquareSize==0.0)
// args: canvas, context
SamIllustration3DObj.prototype.fClearCanvasColor = function(canvas, ctx, color)
{
    // tried adding a subtle gradient -- to make it look at bit nicer...
    var q;
    var xcoord;
    var ycoord;
//    var lingrad = ctx.createLinearGradient(0,0,0,canvas.height);
//    lingrad.addColorStop(0.0, '#eeeeff');
//    lingrad.addColorStop(0.0, '#eeeeee');
//    lingrad.addColorStop(1.0, '#ffffff');
//    ctx.fillStyle = lingrad;
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    var drawableCanvasWidth = this.mDrawableCanvasWidth;
    var xstart = (canvas.width - drawableCanvasWidth) / 2;

    var distance_between_squares = this.mSquareSize;
    if(distance_between_squares==0.0) return;           // if we set mSquareSize to zero, we do not draw the squares

    var squareDistA = samToPixelCoord(canvas, 0, 0);
    var squareDistB = samToPixelCoord(canvas, distance_between_squares, distance_between_squares);

    var distance_in_pixels = squareDistB.x - squareDistA.x;

    var maxX = this.mMaxXsquares;
    var minX = this.mMinXsquares;
    var maxY = this.mMaxYsquares;
    var minY = this.mMinYsquares;

    var qMinX = Math.ceil(minX / distance_between_squares);
    var qMaxX = Math.floor(maxX / distance_between_squares);
    var qMinY = Math.ceil(minY / distance_between_squares);
    var qMaxY = Math.floor(maxY / distance_between_squares);

    for (q = qMinX; q <= qMaxX; q++)
    {
        xcoord = squareDistA.x + q*distance_in_pixels;      // TODO: skip mult
        ctx.strokeStyle = "rgb(105, 151, 164)";
        ctx.lineWidth = .25;
        ctx.beginPath();
        ctx.moveTo(xcoord, 0);
        ctx.lineTo(xcoord, canvas.height);
        ctx.closePath();    // TODO: probably do not need to use closePath()
        ctx.stroke();       // TODO: this should move out of the loop
    }

    for (q = qMinY; q<= qMaxY; q++)
    {
        ycoord = squareDistA.y - q*distance_in_pixels;
        ctx.strokeStyle = "rgb(105, 151, 164)";
        ctx.lineWidth = .25;
        ctx.beginPath();
        ctx.moveTo(xstart, ycoord);
        ctx.lineTo(xstart + drawableCanvasWidth, ycoord);
        ctx.closePath();
        ctx.stroke();       // TODO: this should move out of the loop
    }
};

// fClearCanvasFast: clear the canvas and draw square grid on top (not done when mSquareSize==0.0) OPTIMIZED
// args: canvas, context
SamIllustration3DObj.prototype.fClearCanvasFast = function(canvas, ctx)
{
    var q;
    var xcoord;
    var ycoord;
// tried adding a subtle gradient -- to make it look at bit nicer...
//    var lingrad = ctx.createLinearGradient(0,0,0,canvas.height);
//    lingrad.addColorStop(0.0, '#eeeeff');
//    lingrad.addColorStop(1.0, '#ffffff');
//    ctx.fillStyle = lingrad;
// gradient is way too expensive.... saved 10% TOTAL time in profiler... /TAM

    ctx.fillStyle = "rgb(248,248,255)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);        // tried clearRect, but no speed difference.

    var drawableCanvasWidth = this.mDrawableCanvasWidth;
    var xstart = (canvas.width - drawableCanvasWidth) * 0.5;

    var distance_between_squares = this.mSquareSize;
    if(distance_between_squares==0.0) return;           // if we set mSquareSize to zero, we do not draw the squares

    var squareDistA = samToPixelCoord(canvas, 0, 0);
    var squareDistB = samToPixelCoord(canvas, distance_between_squares, distance_between_squares);

    var distance_in_pixels = squareDistB.x - squareDistA.x;

    var qMinX = Math.ceil(this.mMinXsquares / distance_between_squares);
    var qMaxX = Math.floor(this.mMaxXsquares / distance_between_squares);
    var qMinY = Math.ceil(this.mMinYsquares / distance_between_squares);
    var qMaxY = Math.floor(this.mMaxYsquares / distance_between_squares);


    var xend = xstart + drawableCanvasWidth;

    ctx.strokeStyle = "rgb(105, 151, 164)";
    ctx.lineWidth = .25;
    ctx.beginPath();
    xcoord = squareDistA.x + qMinX * distance_in_pixels;
    for (q = qMinX; q <= qMaxX; q++)
    {
        //xcoord = squareDistA.x + q*distance_in_pixels;
        ctx.moveTo(xcoord, 0);
        ctx.lineTo(xcoord, canvas.height);
        xcoord += distance_in_pixels;
    }

    ycoord = squareDistA.y - qMinY * distance_in_pixels;
    for (q = qMinY; q<= qMaxY; q++)
    {
        //ycoord = squareDistA.y - q*distance_in_pixels;
        ctx.moveTo(xstart, ycoord);
        ctx.lineTo(xend, ycoord);
        ycoord -= distance_in_pixels;
    }
    ctx.stroke();

};

SamIllustration3DObj.prototype.fDrawCoordinateSystem = function(canvas, ctx)
{
    if(!this.mRenderCoordSystem) return;  // we do not want the coordinate system rendered...

    var str;
    var coordXmin = this.mMinXcoord;
    var coordXmax = this.mMaxXcoord;
    var coordYmin = this.mMinYcoord;
    var coordYmax = this.mMaxYcoord;

    samRenderLine(canvas, ctx, coordXmin, 0, coordXmax, 0, "rgb(96,96,96)", 2, true, false, 1.0, 0.0);  // first bool means render with arrow head
    samRenderLine(canvas, ctx, 0, coordYmin, 0, coordYmax, "rgb(96,96,96)", 2, true, false, 1.0, 0.0);  // second bool means dashed lines

    var gridSize = this.mGridSize;
    var labelPos = this.mLabelPos;

    // First let's see how big the GridSize is in pixels:

    var posA = samToPixelCoord(canvas, 0, 0);
    var posB = samToPixelCoord(canvas, gridSize, gridSize);

    // debug write text
    ctx.font = gScaledFont ;
    ctx.textAlign = 'center';
    ctx.textBaseline="middle";
    ctx.fillStyle="rgb(64,64,200)";

    var qmin = Math.ceil(coordXmin/gridSize);
    var qmax = Math.floor(coordXmax/gridSize);

    for(var q = qmin; q <= qmax; q++)
    {
        if(!(    ((q == 0) && (qmin < 0) && (qmax > 0))     // if axis spans [-10 10] do not mark 0
            || (qmin < 0) && (gridSize * q == coordXmin)  // if axis starts right here do not mark
            || (qmax > 0) && (gridSize * q == coordXmax))) // if axis ends right here do not mark
        {
            posA = samToPixelCoord(canvas, 0 + gridSize * q, 0-gridSize*0.125);
            posB = samToPixelCoord(canvas, 0 + gridSize * q, 0);

            ctx.strokeStyle = "rgb(105, 151, 164)";
            ctx.lineWidth   = 2;
            ctx.beginPath();
            ctx.moveTo(posA.x, posA.y);
            ctx.lineTo(posB.x, posB.y);
            ctx.closePath();
            ctx.stroke();
        }

        ctx.fillStyle="rgb(96,96,96)";
        posA = samToPixelCoord(canvas, 0 + gridSize * q, 0 - labelPos*gridSize );
        str = "" + q*gridSize;
        if(!(    ((q == 0) && (qmin < 0) && (qmax > 0))     // if axis spans [-10 10] do not mark 0
            || (qmin < 0) && (gridSize * q == coordXmin)  // if axis starts right here do not mark
            || (qmax > 0) && (gridSize * q == coordXmax))) // if axis ends right here do not mark
            ctx.fillText(str, posA.x, posA.y, canvas.width - 20);
    }

    qmin = Math.ceil(coordYmin/gridSize);
    qmax = Math.floor(coordYmax/gridSize);
    
    for(q = qmin; q <= qmax; q++)
    {
        if(!(    ((q == 0) && (qmin < 0) && (qmax > 0))     // if axis spans [-10 10] do not mark 0
            || (qmin < 0) && (gridSize * q == coordYmin)  // if axis starts right here do not mark
            || (qmax > 0) && (gridSize * q == coordYmax))) // if axis ends right here do not mark
        {
            posA = samToPixelCoord(canvas, 0 - gridSize*0.125,  q*gridSize);
            posB = samToPixelCoord(canvas, 0 , q*gridSize);

            ctx.strokeStyle = "rgb(105, 151, 164)";
            ctx.lineWidth   = 2;
            ctx.beginPath();
            ctx.moveTo(posA.x, posA.y);
            ctx.lineTo(posB.x, posB.y);
            ctx.closePath();
            ctx.stroke();
        }
        ctx.fillStyle="rgb(96,96,96)";
        posA = samToPixelCoord(canvas, 0-labelPos*gridSize , 0 + gridSize * q);
        str = "" + q*gridSize;
        if(!(    ((q == 0) && (qmin < 0) && (qmax > 0))     // if axis spans [-10 10] do not mark 0
            || (qmin < 0) && (gridSize * q == coordYmin)  // if axis starts right here do not mark
            || (qmax > 0) && (gridSize * q == coordYmax))) // if axis ends right here do not mark
            ctx.fillText(str, posA.x, posA.y);
    }
};

SamIllustration3DObj.prototype.fDrawCoordinateSystemFast = function(canvas, ctx)
{
    if(!this.mRenderCoordSystem) return;  // we do not want the coordinate system rendered...

    var str;
    var coordXmin = this.mMinXcoord;
    var coordXmax = this.mMaxXcoord;
    var coordYmin = this.mMinYcoord;
    var coordYmax = this.mMaxYcoord;

    samRenderLine(canvas, ctx, coordXmin, 0, coordXmax, 0, "rgb(96,96,96)", 2, true, false, 1.0, 0.0);  // first bool means render with arrow head
    samRenderLine(canvas, ctx, 0, coordYmin, 0, coordYmax, "rgb(96,96,96)", 2, true, false, 1.0, 0.0);  // second bool means dashed lines

    var gridSize = this.mGridSize;
    var labelPos = this.mLabelPos;

    // First let's see how big the GridSize is in pixels:

    var posA = samToPixelCoord(canvas, 0, 0);
    var posB = samToPixelCoord(canvas, gridSize, gridSize);

    var qmin1 = Math.ceil(coordXmin/gridSize);
    var qmax1 = Math.floor(coordXmax/gridSize);
    var qmin2 = Math.ceil(coordYmin/gridSize);
    var qmax2 = Math.floor(coordYmax/gridSize);


    // much faster to draw first all lines and then text
    ctx.strokeStyle = "rgb(105, 151, 164)";
    ctx.lineWidth   = 2;
    ctx.beginPath();
    for(var q = qmin1; q <= qmax1; q++)
    {
        if(!(    ((q == 0) && (qmin1 < 0) && (qmax1 > 0))     // if axis spans [-10 10] do not mark 0
            || (qmin1 < 0) && (gridSize * q == coordXmin)  // if axis starts right here do not mark
            || (qmax1 > 0) && (gridSize * q == coordXmax))) // if axis ends right here do not mark
        {
            posA = samToPixelCoord(canvas, 0 + gridSize * q, 0-gridSize*0.125);
            posB = samToPixelCoord(canvas, 0 + gridSize * q, 0);
            ctx.moveTo(posA.x, posA.y);
            ctx.lineTo(posB.x, posB.y);
        }
    }
    ctx.stroke();

    ctx.beginPath();
    for(q = qmin2; q <= qmax2; q++)
    {
        if(!(    ((q == 0) && (qmin2 < 0) && (qmax2 > 0))     // if axis spans [-10 10] do not mark 0
            || (qmin2 < 0) && (gridSize * q == coordYmin)  // if axis starts right here do not mark
            || (qmax2 > 0) && (gridSize * q == coordYmax))) // if axis ends right here do not mark
        {
            posA = samToPixelCoord(canvas, 0 - gridSize*0.125,  q*gridSize);
            posB = samToPixelCoord(canvas, 0 , q*gridSize);

            ctx.moveTo(posA.x, posA.y);
            ctx.lineTo(posB.x, posB.y);
        }
    }
    ctx.stroke();


    ctx.font = gScaledFont;
    ctx.textAlign = 'center';
    ctx.textBaseline="middle";
    ctx.fillStyle="rgb(96,96,96)";
    for(q = qmin1; q <= qmax1; q++)
    {
        posA = samToPixelCoord(canvas, 0 + gridSize * q, 0 - labelPos*gridSize );
        str = "" + q*gridSize;
        if(!(    ((q == 0) && (qmin1 < 0) && (qmax1 > 0))     // if axis spans [-10 10] do not mark 0
            || (qmin1 < 0) && (gridSize * q == coordXmin)  // if axis starts right here do not mark
            || (qmax1 > 0) && (gridSize * q == coordXmax))) // if axis ends right here do not mark
            ctx.fillText(str, posA.x, posA.y, canvas.width - 20);
    }
    for(q = qmin2; q <= qmax2; q++)
    {
        posA = samToPixelCoord(canvas, 0-labelPos*gridSize , 0 + gridSize * q);
        str = "" + q*gridSize;
        if(!(    ((q == 0) && (qmin2 < 0) && (qmax2 > 0))     // if axis spans [-10 10] do not mark 0
            || (qmin2 < 0) && (gridSize * q == coordYmin)  // if axis starts right here do not mark
            || (qmax2 > 0) && (gridSize * q == coordYmax))) // if axis ends right here do not mark
            ctx.fillText(str, posA.x, posA.y);
    }
};

// adds a 1D value to our list of 1D values, and marks whether the user can move the point or not
SamIllustration3DObj.prototype.fAdd1DPoint = function(value, can_be_moved)
{
    var point1;
    point1 = {};                                 // == new Object()
    point1.mValue = [value];
    point1.mCanMove = can_be_moved;
    point1.mIsFunctionOfTwo1DPoints = false;     // indicating that this is a simple scalar 1d value (since it's false)
    point1.mFunctionPointIdx1 = -1;              // won't be used, because mIsFunctionOfTwo1DPoints is false
    point1.mFunctionPointIdx2 = -1;              // won't be used, because mIsFunctionOfTwo1DPoints is false
    point1.mFunction = SAM_FUNC_NONE;            // no function will be used
    point1.mNumDecimals = -1;                    // -1 == no rounding -- otherwise, rounding happens after the value has been computed.
    point1.mMinLimit = Number.NEGATIVE_INFINITY;
    point1.mMaxLimit = Number.POSITIVE_INFINITY;

    // could not find a nice way to do a copy in JavaScript  :-( need to put an exact copy of point1 into mOriginalValues1D
    var point2;
    point2 = {};                                 // == new Object()
    point2.mValue = [value];
    point2.mCanMove = can_be_moved;
    point2.mIsFunctionOfTwo1DPoints = false;     // indicating that this is a simple scalar 1d value (since it's false)
    point2.mFunctionPointIdx1 = -1;              // won't be used, because mIsFunctionOfTwo1DPoints is false
    point2.mFunctionPointIdx2 = -1;              // won't be used, because mIsFunctionOfTwo1DPoints is false
    point2.mFunction = SAM_FUNC_NONE;            // no function will be used
    point2.mNumDecimals = -1;                    // -1 == no rounding -- otherwise, rounding happens after the value has been computed.
    point2.mMinLimit = Number.NEGATIVE_INFINITY;
    point2.mMaxLimit = Number.POSITIVE_INFINITY;

    this.mValues1D.push(point1);                                    // this is a much nicer way of adding an element last in the list
    this.mOriginalValues1D.push(point2);
    return this.mValues1D.length-1;             // return the index of the 1D point
};

SamIllustration3DObj.prototype.fAdd1DPointArray = function(value_array, can_be_moved)
{
    var point1;
    point1 = {};                                 // == new Object()
    point1.mValue = value_array;
    //console.log("len : " + point1.mValue.length);
    point1.mCanMove = can_be_moved;
    point1.mIsFunctionOfTwo1DPoints = false;     // indicating that this is a simple scalar 1d value (since it's false)
    point1.mFunctionPointIdx1 = -1;              // won't be used, because mIsFunctionOfTwo1DPoints is false
    point1.mFunctionPointIdx2 = -1;              // won't be used, because mIsFunctionOfTwo1DPoints is false
    point1.mFunction = SAM_FUNC_NONE;            // no function will be used
    point1.mNumDecimals = -1;                    // -1 == no rounding -- otherwise, rounding happens after the value has been computed.
    point1.mMinLimit = Number.NEGATIVE_INFINITY;
    point1.mMaxLimit = Number.POSITIVE_INFINITY;

    // could not find a nice way to do a copy in JavaScript  :-( need to put an exact copy of point1 into mOriginalValues1D
    var point2;
    point2 = {};                                 // == new Object()
    point2.mValue = value_array.slice();         // make a real copy
    point2.mCanMove = can_be_moved;
    point2.mIsFunctionOfTwo1DPoints = false;     // indicating that this is a simple scalar 1d value (since it's false)
    point2.mFunctionPointIdx1 = -1;              // won't be used, because mIsFunctionOfTwo1DPoints is false
    point2.mFunctionPointIdx2 = -1;              // won't be used, because mIsFunctionOfTwo1DPoints is false
    point2.mFunction = SAM_FUNC_NONE;            // no function will be used
    point2.mNumDecimals = -1;                    // -1 == no rounding -- otherwise, rounding happens after the value has been computed.
    point2.mMinLimit = Number.NEGATIVE_INFINITY;
    point2.mMaxLimit = Number.POSITIVE_INFINITY;

    this.mValues1D.push(point1);                                    // this is a much nicer way of adding an element last in the list
    this.mOriginalValues1D.push(point2);
    return this.mValues1D.length-1;             // return the index of the 1D point
};

SamIllustration3DObj.prototype.fAddLimitsTo1DPoint = function(coord_idx, minLimit, maxLimit)
{
    this.mValues1D[coord_idx].mMinLimit = minLimit;
    this.mValues1D[coord_idx].mMaxLimit = maxLimit;
    this.mOriginalValues1D[coord_idx].mMinLimit = minLimit;
    this.mOriginalValues1D[coord_idx].mMaxLimit = maxLimit;
};

SamIllustration3DObj.prototype.fRound1DPoint = function(coord_idx, numDecimals)
{
    this.mValues1D[coord_idx].mNumDecimals = numDecimals;
    this.mOriginalValues1D[coord_idx].mNumDecimals = numDecimals;
};

SamIllustration3DObj.prototype.fSet1DValue = function(idx, value)
{
    var i = this.getValueIndex(this.mValues1D[idx]);
    this.mValues1D[idx].mValue[i] = value;
};

SamIllustration3DObj.prototype.fAddFunctionOfTwo1DPoints = function(idx1, idx2, function_type, can_be_moved)
{
    var point;
    point = {};
    point.mValue = [0];                           // won't be used here...
    point.mCanMove = can_be_moved;              // in some special cases a "function can be moved" as well
    point.mIsFunctionOfTwo1DPoints = true;      // indicating that this is indeed a FUNCTION of two other points
    point.mFunctionPointIdx1 = idx1;            // index to first point
    point.mFunctionPointIdx2 = idx2;            // index to second point
    point.mFunction = function_type;            // e.g., SAM_FUNC_ADD, SAM_FUNC_SUB, etc.
    point.mMinLimit = Number.NEGATIVE_INFINITY;
    point.mMaxLimit = Number.POSITIVE_INFINITY;

    this.mValues1D.push(point);                             // this is a much nicer way of adding an element last in the list
    this.mOriginalValues1D.push(point);
    return this.mValues1D.length-1;             // return the index of the 1D point
};

function samClamp(value, minval, maxval)
{
  return Math.min(Math.max(value, minval), maxval);
};

// this function returns the scalar value of the 1D point, unless it is defined as a function
// of two other 1D points, and in that case, the function is evaluated recursively
SamIllustration3DObj.prototype.fGet1DPointValue = function(idx)
{
    var point1D = this.mValues1D[idx];
    var p0, p1;
     // special handling for computing height and width of a text
    if(point1D.mFunction == SAM_FUNC_FONT_HEIGHT)
    {
        p0 = samToPaperCoord(this.mParentCanvas, 0.0, 0.0);
        p1 = samToPaperCoord(this.mParentCanvas, gFontSizeInPixels * gScaleFactor, 0.0);
        return p1.x - p0.x;
    }
    else if(point1D.mFunction == SAM_FUNC_FONT_WIDTH)
    {
        var text = point1D.mFunctionPointIdx1;              // we have the text_1d_idx in mFunctionPointIdx1
        var ctx = this.mParentCanvas.getContext("2d");
        ctx.font = text.mFont;
        //var len = ctx.measureText(str);
        //p0 = samToPaperCoord(this.mParentCanvas, 0.0, 0.0);
        //p1 = samToPaperCoord(this.mParentCanvas, len, 0.0);
        // TBD... return p1.x-p0.x??s
    }

    // first test if we have a simple 1D point (scalar value)
    if(!point1D.mIsFunctionOfTwo1DPoints)
    {
        // each mValue to be an array that can be different depending on mCurrentAnimationStep
        // hence the extra checks to compute a correct index here
        var idxX = this.getValueIndex(point1D);
        if(point1D.mNumDecimals >= 0) point1D.mValue[idxX] = samRoundToNumDecimals(point1D.mValue[idxX], point1D.mNumDecimals);
//        return point1D.mValue[idxX];
        return samClamp( point1D.mValue[idxX], point1D.mMinLimit, point1D.mMaxLimit);
    }

    // at this point, we know that the 1D value is a function of two other 1D-values...
    var idx1 = point1D.mFunctionPointIdx1;
    var idx2 = point1D.mFunctionPointIdx2;
    var value1 = this.fGet1DPointValue(idx1);   // recursive call...
    var value2 = this.fGet1DPointValue(idx2);   // recursive call...

    var func_value;
    switch(point1D.mFunction)
    {
        case SAM_FUNC_ADD:                      // output is defined as the sum of the two 1D points
            func_value = value1 + value2;
            break;
        case SAM_FUNC_SUB:                      // output is defined as the subtraction
            func_value = value1 - value2;
            break;
        case SAM_FUNC_MUL:                      // output is defined as the multiplication
            func_value = value1 * value2;
            break;
        case SAM_FUNC_SIGN_OF_A_TIMES_B:        // output is defined as sign(A)*B
            func_value = value1 >= 0 ? value2 : -value2;
            break;
        case SAM_FUNC_NEG_SIGN_OF_A_TIMES_B:    // output is defined as -sign(A)*B
            func_value = value1 <= 0 ? value2 : -value2;
            break;
        case SAM_FUNC_MEAN:                      // output is defined as the sum of the two 1D points divided by two
            func_value = (value1 + value2)/2.0;
            break;
        case SAM_FUNC_DIV:                      // output is defined as the division of the two 1D points
            func_value = value1/value2;
            break;
        case SAM_FUNC_SQRT:                     // output only depends on the 1st parameter
            if(value1 < 0.0) func_value = 0.0;
            else             func_value = Math.sqrt(value1);
            break;
        case SAM_FUNC_BOOLEAN_IS_POSITIVE:      // output only depends on the first parameter: if value>=0.0 --> 1.0, otherwise 0.0
            if(value1 < 0.0) func_value = 0.0;
            else             func_value = 1.0;
            break;
        case SAM_FUNC_COPY:
            func_value  = value1;               // simply copy the value -- useful when you have a mCanMove value, and...
            break;                              // ...want to create a copy that cannot move
        case SAM_FUNC_COSINE:
            func_value = Math.cos(value1);
            break;
        case SAM_FUNC_SINE:
            func_value = Math.sin(value1);
            break;
        case SAM_FUNC_ATAN2:
            func_value = Math.atan2(value1, value2);
            break;
        case SAM_FUNC_ABS:
            func_value = Math.abs(value1);
            break;
    }
    if(point1D.mNumDecimals >=0) func_value = samRoundToNumDecimals(func_value, point1D.mNumDecimals);
    //return func_value;
    return samClamp( func_value, point1D.mMinLimit, point1D.mMaxLimit);
};

// generate a 2D point by using two indices into the mValues1D list...
SamIllustration3DObj.prototype.fAdd2DPoint = function(idx1D_1, idx1D_2)
{
    var point2D;
    point2D = {};
    point2D.mValueIdx1 = idx1D_1;
    point2D.mValueIdx2 = idx1D_2;
    point2D.mNormalize = 0;
    point2D.mInteractivityBooleanArray = [];    // Array of boolean showing if point can be moved
    this.mPoints2D.push(point2D);
    return this.mPoints2D.length-1;             // return the index of the 2D point
};

// same as fAdd2DPoint but vector normalizes to 1.0 every time we press the mouse button
SamIllustration3DObj.prototype.fAddNorm2DPoint = function(idx1D_1, idx1D_2)
{
    var point2D;
    point2D = {};
    point2D.mValueIdx1 = idx1D_1;
    point2D.mValueIdx2 = idx1D_2;
    point2D.mInteractivityBooleanArray = [];    // Array of boolean showing if point can be moved
    point2D.mNormalize = 1;
    this.mPoints2D.push(point2D);
    return this.mPoints2D.length-1;             // return the index of the 2D point
};

// fLazyAdd2DPoint: adds a 2D point by just specifying an x- and a y-coordinate.
//   this is not as flexible as adding two 1D points, and creating a 2D point from them, but this
//   is much faster when you just want a single point.
SamIllustration3DObj.prototype.fLazyAdd2DPoint = function(x_coord, y_coord, can_be_moved)
{
    var px_idx = this.fAdd1DPoint(x_coord, can_be_moved);
    var py_idx = this.fAdd1DPoint(y_coord, can_be_moved);
    return this.fAdd2DPoint(px_idx, py_idx);
};

// Like fLazyAdd2DPoint but normalizes the length to 1 every time we
// press the mousebutton
SamIllustration3DObj.prototype.fLazyAddNorm2DPoint = function(x_coord, y_coord, can_be_moved)
{
    var px_idx = this.fAdd1DPoint(x_coord, can_be_moved);
    var py_idx = this.fAdd1DPoint(y_coord, can_be_moved);
    return this.fAddNorm2DPoint(px_idx, py_idx);
};

// add a 2D line, possibly dashed, and possibly with an arrowhead for SamIllustration3DObj
SamIllustration3DObj.prototype.fAdd2DLine = function(point_idx1, point_idx2, color, linewidth, bArrowHead, bDashed, dash_fill, dash_space)
{
    var line;
    line = {};
    line.mObjectType = SAM_OBJECT_TYPE_2D_LINE;         // indicating that this is a line!
    line.mIsAnimated = false;
    line.mVisibilityBooleans = [];                      // this one is for simple on/off animation
    line.mColor = color;
    // and here comes the line specific variables
    line.mPointIdx1 = point_idx1;
    line.mPointIdx2 = point_idx2;
    line.mLineWidth = linewidth;
    line.mHasArrowHead = bArrowHead;
    line.mIsDashed = bDashed;
    line.mDashFill = dash_fill;
    line.mDashSpace = dash_space;
    line.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(line);
    return this.mObjects.length-1;
};


/**
 * fAdd2DCirclePixelRadius() -- add a circle with a radius set in pixels! (center point is in paper coords though...)
 * @param center_point_idx
 * @param radius
 * @param linewidth
 * @param linecolor
 * @param fillcolor
 * @param bFilled
 * @return {Number}
 */
SamIllustration3DObj.prototype.fAdd2DCirclePixelRadius = function(center_point_idx, radius, linewidth, linecolor, fillcolor, bFilled)
{
    var circle;
    circle = {};
    circle.mObjectType = SAM_OBJECT_TYPE_CIRCLE_2D;      // indicating that this is a circle!
    circle.mIsAnimated = false;
    circle.mVisibilityBooleans = [];                  // this one is for simple on/off animation
    circle.mColor = linecolor;
    circle.mFillColor = fillcolor;
    circle.mCenterIdx = center_point_idx;
    circle.mRadius = radius;
    circle.mLineWidth = linewidth;
    circle.mIsFilled = bFilled;
    circle.mHasPixelRadius =  true;
    circle.mHasVariableRadius = false;
    circle.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(circle);
    return this.mObjects.length-1;
};

// same as above, except this one does NOT have its radius in pixel coords -- instead it is in paper coords...
SamIllustration3DObj.prototype.fAdd2DCircle = function(center_point_idx, radius, linewidth, linecolor, fillcolor, bFilled)
{
    var idx = this.fAdd2DCirclePixelRadius(center_point_idx, radius, linewidth, linecolor, fillcolor, bFilled);
    this.mObjects[idx].mHasPixelRadius = false;
    return idx;
};

// same as above, except this one does NOT have its radius in pixel coords -- instead it is in paper coords...
SamIllustration3DObj.prototype.fAdd2DCircleVariableRadius = function(center_point_idx, radius_idx, linewidth, linecolor, fillcolor, bFilled)
{
    var idx = this.fAdd2DCirclePixelRadius(center_point_idx, radius_idx, linewidth, linecolor, fillcolor, bFilled);
    this.mObjects[idx].mHasPixelRadius = false;
    this.mObjects[idx].mHasVariableRadius = true;
    return idx;
};


// fAddArc(): add a arc, defined by one center point, and two other points, and a radius
//    will be rendered each frame depending on its visibility
SamIllustration3DObj.prototype.fAddArc = function(center_point_idx, point1_idx, point2_idx, radius, color, linewidth, bFilled)
{
    var arc;
    arc = {};
    arc.mObjectType = SAM_OBJECT_TYPE_ARC;              // indicating that this is an arc
    arc.mIsAnimated = false;
    arc.mVisibilityBooleans = [];                    // this one is for simple on/off animation
    arc.mColor = color;
    // next follows arc-specific parameters
    arc.mCenterIdx = center_point_idx;
    arc.mPointIdx1 = point1_idx;
    arc.mPointIdx2 = point2_idx;
    arc.mRadius = radius;
    arc.mLineWidth = linewidth;
    arc.mIsFilled = bFilled;
    arc.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(arc);
    return this.mObjects.length-1;
};

// add an equation using pixel coordinates so that it is possible to position things accurately
SamIllustration3DObj.prototype.fAddPixelEquation = function(reference_point_idx, wrt_to_text_idx, pixel_addon_idx, equation_number, alignmentX, alignmentY)
{
    var equation;
    equation = {};
    equation.mObjectType = SAM_OBJECT_TYPE_PIXEL_EQUATION;      // indicating that this is an equation!
    equation.mAlignmentType = SAM_EQUATION_ALIGN_TYPE_NORMAL;
    equation.mIsAnimated = false;
    equation.mVisibilityBooleans = [];                  // this one is for simple on/off animation
    equation.mColor = "rgba(100,100,100,0.6)";
    equation.mCanvasEquationID = equation_number;
    equation.mReferencePointIdx = reference_point_idx;
    equation.mWrtToTextIdx = wrt_to_text_idx;
    equation.mPixelAddonIdx = pixel_addon_idx;
    equation.mAlignTextX = alignmentX;
    equation.mAlignTextY = alignmentY;
    equation.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(equation);
    return this.mObjects.length-1;
};

// this is for continuous positioning of an equation at an arc (typically to indicate an angle)
// for a triangle from center_point to otherpoint1 to otherpoint2
// text will be located close to centerpoint
SamIllustration3DObj.prototype.fAdd2DEquationNoPopRadius = function(equation_number, center_point_idx, otherpoint1_idx, otherpoint2_idx,
                                                                         radius, radiusfactor, visibility_booleans)
{
    var equation;
    equation = {};
    equation.mObjectType = SAM_OBJECT_TYPE_PIXEL_EQUATION;
    equation.mIsAnimated = false;
    if(arguments.length <7) equation.mVisibilityBooleans = [];          // this one is for simple on/off animation
    else                    equation.mVisibilityBooleans = visibility_booleans;
    equation.mColor = "rgba(100,100,100,0.6)";
    equation.mCanvasEquationID = equation_number;
    equation.mReferencePointIdx = center_point_idx;     // reuse
    equation.mWrtToTextIdx      = otherpoint1_idx;      // reuse
    equation.mPixelAddonIdx     = otherpoint2_idx;      // reuse
    equation.mRadius            = radius;
    equation.mRadiusFactor      = radiusfactor;
    equation.mAlignmentType = SAM_EQUATION_ALIGN_TYPE_ANGLE;
    equation.mSortThisInDepth = true;
    this.mObjects.push(equation);
    return this.mObjects.length-1;
};

// for continuous placement of equation along 2D line (no popping) -- line_point*_idx are 2D
// see chapter 1 for usage
SamIllustration3DObj.prototype.fAdd2DEquationNoPopLine = function(equation_number, line_point1_idx, line_point2_idx, interp_factor,
    radiusfactor, visibility_booleans)
{
    var equation;
    equation = {};
    equation.mObjectType = SAM_OBJECT_TYPE_PIXEL_EQUATION;
    equation.mIsAnimated = false;
    if(arguments.length <6) equation.mVisibilityBooleans = [];          // this one is for simple on/off animation
    else                    equation.mVisibilityBooleans = visibility_booleans;
    equation.mColor = "rgba(100,100,100,0.6)";
    equation.mCanvasEquationID = equation_number;
    equation.mReferencePointIdx = line_point1_idx;     // reuse
    equation.mWrtToTextIdx      = line_point2_idx;      // reuse
    equation.mRadiusFactor      = radiusfactor;
    equation.mInterpolationFactor = interp_factor;
    equation.mAlignmentType     = SAM_EQUATION_ALIGN_TYPE_WRT_LINE;
    equation.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(equation);
    return this.mObjects.length-1;
};

SamIllustration3DObj.prototype.fAdd2DAnimatedEquationNoPop = function(equation_idx1, equation_idx2, animation_reference_number, milli_seconds_per_anim, num_repeats, interpolation_type, display_equation_at_end)
{
    var anim_equation;
    anim_equation = {};
    // the following four lines are just for developing our interactive illustrations...may help find errors when setting up a new illustration
    if(equation_idx1>= this.mObjects.length) console.log("SamIllustration3DObj.fAdd2DAnimatedEquationNoPop equation_idx1 too big...");
    if(equation_idx2>= this.mObjects.length) console.log("SamIllustration3DObj.fAdd2DAnimatedEquationNoPop equation_idx2 too big...");
    if(this.mObjects[equation_idx1].mObjectType != SAM_OBJECT_TYPE_PIXEL_EQUATION) console.log("SamIllustration3DObj.fAdd2DAnimatedEquationNoPop equation_idx1 is not an EQUATION...");
    if(this.mObjects[equation_idx2].mObjectType != SAM_OBJECT_TYPE_PIXEL_EQUATION) console.log("SamIllustration3DObj.fAdd2DAnimatedEquationNoPop equation_idx2 is not an EQUATION...");
    anim_equation.mObjectType = SAM_OBJECT_TYPE_PIXEL_EQUATION;
    anim_equation.mIsAnimated = true;
    anim_equation.mObjectIdx1 = equation_idx1;
    anim_equation.mObjectIdx2 = equation_idx2;
    anim_equation.mVisibilityBooleans = [];
    anim_equation.mDisplayObjectAtEnd = display_equation_at_end;
    anim_equation.mTimer = new SamTimerObj(milli_seconds_per_anim, num_repeats, interpolation_type);

    // This is special code for animated equations (not needed for lines, etc)
    anim_equation.mAnimatedEquationID = animation_reference_number; //this.mNumberOfAnimatedEquations;
    this.mNumberOfAnimatedEquations++;

    // Now push object
    anim_equation.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(anim_equation);
    return this.mObjects.length-1;
};


SamIllustration3DObj.prototype.fAdd2DPixelEquationAtVectorEndPoint = function(equation_number, start_2D_idx, end_2D_idx, radius_factor,
    visibility_booleans)
{
    var equation;
    equation = {};
    equation.mObjectType = SAM_OBJECT_TYPE_PIXEL_EQUATION;    // indicating that this is a equation!
    equation.mAlignmentType = SAM_EQUATION_ALIGN_TYPE_AT_VECTOR_END_POINT;
    equation.mIsAnimated = false;
    if(arguments.length <5) equation.mVisibilityBooleans = [];          // this one is for simple on/off animation
    else                    equation.mVisibilityBooleans = visibility_booleans;
    equation.mColor = "rgba(100,100,100,0.6)";
    equation.mCanvasEquationID = equation_number;
    equation.mReferencePointIdx = end_2D_idx;
    equation.mWrtToTextIdx      = start_2D_idx;
    equation.mPixelAddonIdx     = 0;    // not used
    equation.mAlignTextX        = "";   // not used
    equation.mAlignTextY        = "";   // not used
    equation.mRadiusFactor      = radius_factor;
    equation.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(equation);
    return this.mObjects.length-1;
};

// for continuous placement of equation along 3D line (no popping) -- line_point*_idx are 3D
SamIllustration3DObj.prototype.fAdd3DEquationNoPopLine = function(equation_number, line_point1_idx, line_point2_idx, interp_factor,
    radiusfactor, visibility_booleans)
{
    var equation;
    equation = {};
    equation.mObjectType = SAM_OBJECT_TYPE_3D_PIXEL_EQUATION;
    equation.mIsAnimated = false;
    if(arguments.length <6) equation.mVisibilityBooleans = [];          // this one is for simple on/off animation
    else                    equation.mVisibilityBooleans = visibility_booleans;
    equation.mColor = "rgba(100,100,100,0.6)";
    equation.mCanvasEquationID = equation_number;
    equation.mReferencePointIdx = line_point1_idx;     // reuse
    equation.mWrtToTextIdx      = line_point2_idx;      // reuse
    equation.mRadiusFactor      = radiusfactor;
    equation.mInterpolationFactor = interp_factor;
    equation.mAlignmentType     = SAM_EQUATION_ALIGN_TYPE_WRT_LINE;
    equation.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(equation);
    return this.mObjects.length-1;
};

// add an equation using pixel coordinates so that it is possible to position things accurately
SamIllustration3DObj.prototype.fAdd3DPixelEquation = function(reference_point_3D_idx, from3Didx, to3Didx, quadrant, pixel_addon_2D_idx, equation_number, alignmentX, alignmentY)
{
    var equation;
    equation = {};
    equation.mObjectType = SAM_OBJECT_TYPE_3D_PIXEL_EQUATION;   // indicating that this is an equation!
    equation.mIsAnimated = false;
    equation.mAlignmentType = SAM_EQUATION_ALIGN_TYPE_NORMAL;
    equation.mVisibilityBooleans = [];                          // this one is for simple on/off animation
    equation.mColor = "rgba(100,100,100,0.6)";
    // and here comes the equation specific variables
    //equation.mCanvasName = canvas_name;
    equation.mQuadrant  = quadrant;
    equation.mFrom3DIdx = from3Didx;
    equation.mTo3DIdx   = to3Didx;
    equation.mCanvasEquationID = equation_number;
    equation.mReferencePointIdx = reference_point_3D_idx;
    equation.mPixelAddonIdx = pixel_addon_2D_idx;
    equation.mAlignTextX = alignmentX;
    equation.mAlignTextY = alignmentY;
    equation.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(equation);
    return this.mObjects.length-1;
};

// add an equation using pixel coordinates so that it is possible to position things accurately
SamIllustration3DObj.prototype.fAdd3DPixelEquationAtVectorEndPoint = function(equation_number, start_3D_idx, end_3D_idx, radius_factor,
    visibility_booleans)
{
    var equation;
    equation = {};
    equation.mObjectType = SAM_OBJECT_TYPE_3D_PIXEL_EQUATION;    // indicating that this is an equation!
    equation.mIsAnimated = false;
    equation.mAlignmentType = SAM_EQUATION_ALIGN_TYPE_AT_VECTOR_END_POINT;
    if(arguments.length <5) equation.mVisibilityBooleans = [];          // this one is for simple on/off animation
    else                    equation.mVisibilityBooleans = visibility_booleans;
    equation.mColor = "rgba(100,100,100,0.6)";
    // and here comes the equation specific variables
    //equation.mCanvasName = canvas_name;
    equation.mCanvasEquationID = equation_number;
    equation.mStart3DIdx       = start_3D_idx;
    equation.mEnd3DIdx         = end_3D_idx;
    equation.mPixelAddonIdx    = 0;                 // not used
    equation.mRadiusFactor     = radius_factor;
    equation.mAlignTextX       = "";                // not used
    equation.mAlignTextY       = "";                // not used
    equation.mSortThisInDepth = true;
    this.mObjects.push(equation);
    return this.mObjects.length-1;
};

// add an equation using pixel coordinates so that it is possible to position things accurately
SamIllustration3DObj.prototype.fAdd3DPixelEquationWrtTwo1DIndices = function(reference_point_3D_idx, wrt_X_1D_idx, wrt_Y_1D_idx, pixel_addon_2D_idx, equation_number, alignmentX, alignmentY)
{
    var equation;
    equation = {};
    equation.mObjectType = SAM_OBJECT_TYPE_3D_PIXEL_EQUATION;    // indicating that this is an equation!
    equation.mIsAnimated = false;
    equation.mAlignmentType = SAM_EQUATION_ALIGN_TYPE_WRT_TWO_1D_INDICES;
    equation.mVisibilityBooleans = [];                        // this one is for simple on/off animation
    equation.mColor = "rgba(100,100,100,0.6)";
    equation.mCanvasEquationID = equation_number;
    equation.mReferencePointIdx = reference_point_3D_idx;
    equation.mWrtToText1DIdx_X = wrt_X_1D_idx;
    equation.mWrtToText1DIdx_Y = wrt_Y_1D_idx;
    equation.mPixelAddonIdx = pixel_addon_2D_idx;
    equation.mAlignTextX = alignmentX;
    equation.mAlignTextY = alignmentY;
    equation.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(equation);
    return this.mObjects.length-1;
};


// fAddText(): add text to be rendered on canvas, can print out 1D point as well -- uses default font
// args:    center_point_idx: index to the point that the text should be positioned around
//          text_point_idx: index used for positioning text when wrt_to_text_point is used.
//          array_of_text_and_numbers: an array, which can be mixed with text and integers. For integers, the corresponding 1D point will be printed
//          num_decimals: number of decimals for the 1D points to be printed
//          align_text_X: how to align text horizontally
//          aligt_text_Y: how to align text vertically
SamIllustration3DObj.prototype.fAddText = function(center_point_idx, text_point_idx, color, array_of_text_and_numbers, num_decimals, align_text_X, align_text_Y)
{
    var text;
    text = {};
    text.mObjectType = SAM_OBJECT_TYPE_TEXT_2D;        // indicating that this is a piece of text
    text.mIsAnimated = false;
    text.mVisibilityBooleans = [];                  // this one is for simple on/off animation
    text.mColor = color;
    // and here comes the text specific variables
    text.mCenterIdx = center_point_idx;
    text.mTextIdx = text_point_idx;                 // This is used for positioning text when wrt_to_text_point is used. 
    text.mArrayOfTextAndNumbers = array_of_text_and_numbers;
    text.mNumDecimals = num_decimals;
    text.mAlignTextX = align_text_X;
    text.mAlignTextY = align_text_Y;
    text.mPrintOutOperation = false;
    text.mFont = gFontSizeInPixels*gScaleFactor + "px Times New Roman";              // the default font
    text.mOffsetIdx = -1;  // no pixel offset
    text.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(text);
    return this.mObjects.length-1;
};

// fAddBoldText(): same as fAddText, but with bold font.
SamIllustration3DObj.prototype.fAddBoldText = function(center_point_idx, text_point_idx, color, array_of_text_and_numbers, num_decimals, align_text_X, align_text_Y)
{
    var idx = this.fAddText(center_point_idx, text_point_idx, color, array_of_text_and_numbers, num_decimals, align_text_X, align_text_Y);
    this.mObjects[idx].mFont = "bold " + gFontSizeInPixels*gScaleFactor +"px Times New Roman";              // bold font
    return idx;
};

// fAddItalicText(): same as fAddText, but with italic font.
SamIllustration3DObj.prototype.fAddItalicText = function(center_point_idx, text_point_idx, color, array_of_text_and_numbers, num_decimals, align_text_X, align_text_Y)
{
    var idx = this.fAddText(center_point_idx, text_point_idx, color, array_of_text_and_numbers, num_decimals, align_text_X, align_text_Y);
    this.mObjects[idx].mFont = "italic " + gFontSizeInPixels*gScaleFactor +"px Times New Roman";              // italic font
    return idx;
};

// fAddTextOffset(): same as fAddText, but with an offset defined in pixels. 
SamIllustration3DObj.prototype.fAddTextWithPixelOffset = function(center_point_idx, text_point_idx, color, array_of_text_and_numbers, num_decimals, align_text_X, align_text_Y, offset_idx)
{
    var idx = this.fAddText(center_point_idx, text_point_idx, color, array_of_text_and_numbers, num_decimals, align_text_X, align_text_Y);
    this.mObjects[idx].mOffsetIdx = offset_idx;
    return idx;
};

// add an svg object
// args: center_point_idx: index to the point that the SVG-object should be positioned around
SamIllustration3DObj.prototype.fAddSVGequation = function(center_point_idx)
{
    var svg_equation;
    svg_equation = {};
    // General variables    
    svg_equation.mObjectType = SAM_OBJECT_TYPE_SVG;    // indicating that this is an SVG element
    svg_equation.mIsAnimated = false;
    svg_equation.mVisibilityBooleans = [];             // this one is for simple on/off animation
    // and here comes the text specific variables
    svg_equation.mCenterIdx = center_point_idx;

    svg_equation.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(svg_equation);
    return this.mObjects.length-1;
};

// same as fAddText above, but this one sets mPrintOutOperation to true, so that the operation can be printed out using
// special code (to handle things like: 4+-1=3 becomes 4-1=3
SamIllustration3DObj.prototype.fAddOperationText = function(center_point_idx, text_point_idx, color, array_of_text_and_numbers, num_decimals, align_text_X, align_text_Y)
{
    var idx = this.fAddText(center_point_idx, text_point_idx, color, array_of_text_and_numbers, num_decimals, align_text_X, align_text_Y);
    this.mObjects[idx].mPrintOutOperation = true;
    return idx;
};

// add an animated line (from one line to another...) (interpolating position and color)
SamIllustration3DObj.prototype.fAddAnimatedLine = function(line_idx1, line_idx2, milli_seconds_per_anim, num_repeats, interpolation_type, display_line_at_end)
{
    var anim_line;
    anim_line = {};
    // the following four lines are just for developing our interactive illustrations...
    // ...may help find errors when setting up a new illustration
    if(line_idx1>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx1 too big...");
    if(line_idx2>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx2 too big...");
    if(this.mObjects[line_idx1].mObjectType != SAM_OBJECT_TYPE_2D_LINE) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx1 is not a LINE...");
    if(this.mObjects[line_idx2].mObjectType != SAM_OBJECT_TYPE_2D_LINE) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx2 is not a LINE...");
    anim_line.mObjectType = SAM_OBJECT_TYPE_2D_LINE;
    anim_line.mIsAnimated = true;
    anim_line.mObjectIdx1 = line_idx1;
    anim_line.mObjectIdx2 = line_idx2;
    anim_line.mVisibilityBooleans = [];                 // this one is for indicating when to interpolate
    anim_line.mDisplayObjectAtEnd = display_line_at_end;
    anim_line.mTimer = new SamTimerObj(milli_seconds_per_anim, num_repeats, interpolation_type);
    anim_line.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(anim_line);
    return this.mObjects.length-1;
};

// add an animated sinus arc 
SamIllustration3DObj.prototype.fAddAnimatedSinus = function(line_idx1, line_idx2, milli_seconds_per_anim, num_repeats, interpolation_type, display_line_at_end)
{
    var anim_line;
    anim_line = {};
    // the following four lines are just for developing our interactive illustrations...
    // ...may help find errors when setting up a new illustration
    if(line_idx1>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx1 too big...");
    if(line_idx2>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx2 too big...");
    if(this.mObjects[line_idx1].mObjectType != SAM_OBJECT_TYPE_2D_LINE) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx1 is not a LINE...");
    if(this.mObjects[line_idx2].mObjectType != SAM_OBJECT_TYPE_2D_LINE) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx2 is not a LINE...");
    anim_line.mObjectType = SAM_OBJECT_TYPE_2D_SINUS;
    anim_line.mIsAnimated = true;
    anim_line.mObjectIdx1 = line_idx1;
    anim_line.mObjectIdx2 = line_idx2;
    anim_line.mVisibilityBooleans = [];                 // this one is for indicating when to interpolate
    anim_line.mDisplayObjectAtEnd = display_line_at_end;

    // Normally we would just use milli_seconds_per_anim.
    // But we want to be able to change this with a slider.
    // Hence we use the last coordinate in control line as
    // the variable. 
    var endpoints2 = this.fGet2DLineEndPoints(anim_line.mObjectIdx2);
    milli_seconds_per_anim = endpoints2.y1;

    anim_line.mTimer = new SamTimerObj(milli_seconds_per_anim, num_repeats, interpolation_type);
    anim_line.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(anim_line);
    return this.mObjects.length-1;
};

// special function for the three weights figure
SamIllustration3DObj.prototype.fAddAnimatedThreeWeights = function(line_idx1, line_idx2, line_idx3, line_idx4, phases, amplitudes, eigenvalues, R_3x3, milli_seconds_per_anim, num_repeats, interpolation_type, display_line_at_end)
{
    var anim_line;
    anim_line = {};
    // the following four lines are just for developing our interactive illustrations...
    // ...may help find errors when setting up a new illustration
    if(line_idx1>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx1 too big...");
    if(line_idx2>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx2 too big...");
    if(line_idx3>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx1 too big...");
    if(line_idx4>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx2 too big...");
    if(this.mObjects[line_idx1].mObjectType != SAM_OBJECT_TYPE_2D_LINE) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx1 is not a LINE...");
    if(this.mObjects[line_idx2].mObjectType != SAM_OBJECT_TYPE_2D_LINE) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx2 is not a LINE...");
    if(this.mObjects[line_idx3].mObjectType != SAM_OBJECT_TYPE_2D_LINE) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx1 is not a LINE...");
    if(this.mObjects[line_idx4].mObjectType != SAM_OBJECT_TYPE_2D_LINE) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx2 is not a LINE...");
    anim_line.mObjectType = SAM_OBJECT_TYPE_THREE_WEIGHTS;
    anim_line.mIsAnimated = true;
    anim_line.mObjectIdx1 = line_idx1;
    anim_line.mObjectIdx2 = line_idx2;
    anim_line.mObjectIdx3 = line_idx3;
    anim_line.mObjectIdx4 = line_idx4;
    anim_line.mObjectVec1 = phases;
    anim_line.mObjectVec2 = amplitudes;
    anim_line.mObjectVec3 = eigenvalues;
    anim_line.mObjectMat3x3 = R_3x3;
    anim_line.mVisibilityBooleans = [];                 // this one is for indicating when to interpolate
    anim_line.mDisplayObjectAtEnd = display_line_at_end;

    anim_line.mTimer = new SamTimerObj(milli_seconds_per_anim, num_repeats, interpolation_type);
    anim_line.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(anim_line);
    return this.mObjects.length-1;
};



// add an animated circle (from one circle to another...) (interpolating position and color)
SamIllustration3DObj.prototype.fAddAnimatedCircle = function(circle_idx1, circle_idx2, milli_seconds_per_anim, num_repeats, interpolation_type, display_circle_at_end)
{
    var anim_circle;
    anim_circle = {};
    // the following four lines are just for developing our interactive illustrations...
    // ...may help find errors when setting up a new illustration
    if(circle_idx1>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimatedCircle circle_idx1 too big...");
    if(circle_idx2>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimatedCircle circle_idx2 too big...");
    if(this.mObjects[circle_idx1].mObjectType != SAM_OBJECT_TYPE_CIRCLE_2D) console.log("SamIllustration3DObj.fAddAnimatedCircle circle_idx1 is not a CIRCLE...");
    if(this.mObjects[circle_idx2].mObjectType != SAM_OBJECT_TYPE_CIRCLE_2D) console.log("SamIllustration3DObj.fAddAnimatedCircle circle_idx2 is not a CIRCLE...");
    anim_circle.mObjectType = SAM_OBJECT_TYPE_CIRCLE_2D;
    anim_circle.mIsAnimated = true;
    anim_circle.mObjectIdx1 = circle_idx1;
    anim_circle.mObjectIdx2 = circle_idx2;
    anim_circle.mVisibilityBooleans = [];                 // this one is for indicating when to interpolate
    anim_circle.mDisplayObjectAtEnd = display_circle_at_end;
    anim_circle.mTimer = new SamTimerObj(milli_seconds_per_anim, num_repeats, interpolation_type);
    anim_circle.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(anim_circle);
    return this.mObjects.length-1;
};

SamIllustration3DObj.prototype.fAddComplexAnimated2DEquation = function(eq_id_start, eq_id_anim, eq_id_end,
    start_point_2d_idx_t0, end_point_2d_idx_t0, start_point_2d_idx_t1, end_point_2d_idx_t1, t_interpolation_parameter, quadrant,
    milliseconds, repeats, pixel_offset2D, default_anim_stage, radius_factor)
{
    if(!radius_factor) radius_factor = 1.0;  // this makes radius_factor 1.0 as default IF user has NOT supplied it as a parameter

    var text_start = this.fAdd2DEquationNoPopLine(eq_id_start, start_point_2d_idx_t0, end_point_2d_idx_t0, t_interpolation_parameter,  radius_factor);
    var text_end   = this.fAdd2DEquationNoPopLine(eq_id_end, start_point_2d_idx_t1, end_point_2d_idx_t1, t_interpolation_parameter,  radius_factor);
    var text_anim = this.fAdd2DAnimatedEquationNoPop(text_start, text_end, eq_id_anim, milliseconds, repeats, SAM_INTERPOLATION_SMOOTHSTEP, true);

    // create default bool arrays: based on default_anim_stage, which is the stage when the text is animated
    var end_array = [];
    var anim_array = [];
    for(var q=0; q<=default_anim_stage+1; q++)
    {
        if(q != default_anim_stage)   anim_array.push(false);
        else                          anim_array.push(true);
        if(q != default_anim_stage+1) end_array.push(false);
        else                          end_array.push(true);
    }
    this.fSetVisibilityBooleans(text_end, end_array);
    this.fSetAnimatedObjectVisibilityBooleans(text_anim, anim_array);

    // as an alternative, the user can get these and set the visibility booleans henself (him/her = hen ;-)
    return {start_id:text_start, anim_id:text_anim, end_id: text_end};
};

SamIllustration3DObj.prototype.fAddComplexAnimated2DEquationAtVectorEndPoint = function(eq_id_start, eq_id_anim, eq_id_end,
    start_point_2d_idx_t0, end_point_2d_idx_t0, start_point_2d_idx_t1, end_point_2d_idx_t1, quadrant,
    milliseconds, repeats, radius_factor, default_anim_stage)
{
    var text_start = this.fAdd2DPixelEquationAtVectorEndPoint(eq_id_start, start_point_2d_idx_t0, end_point_2d_idx_t0, radius_factor);
    var text_end   = this.fAdd2DPixelEquationAtVectorEndPoint(eq_id_end, start_point_2d_idx_t1, end_point_2d_idx_t1, radius_factor);
    var text_anim  = this.fAddAnimatedPixelEquation(text_start, text_end, eq_id_anim, milliseconds, repeats, SAM_INTERPOLATION_SMOOTHSTEP, true);

    // create default bool arrays: based on default_anim_stage, which is the stage when the text is animated
    var start_array = [];
    var end_array = [];
    var anim_array = [];
    for(var q=0; q <= default_anim_stage+1; q++)
    {
        if(q < default_anim_stage)    start_array.push(true);
        else                          start_array.push(false);
        if(q != default_anim_stage)   anim_array.push(false);
        else                          anim_array.push(true);
        if(q != default_anim_stage+1) end_array.push(false);
        else                          end_array.push(true);
    }
    this.fSetVisibilityBooleans(text_start, start_array);
    this.fSetVisibilityBooleans(text_end, end_array);
    this.fSetAnimatedObjectVisibilityBooleans(text_anim, anim_array);

    // as an alternative, the user can get these and set the visibility booleans henself (him/her = hen ;-)
    return {start_id:text_start, anim_id:text_anim, end_id: text_end};
};


SamIllustration3DObj.prototype.fAddComplexDisappearAnimated2DEquation = function(eq_id_start, eq_id_anim, eq_id_end,
    start_point_2d_idx_t0, end_point_2d_idx_t0, start_point_2d_idx_t1, end_point_2d_idx_t1, t_interpolation_parameter, quadrant,
    milliseconds, repeats, pixel_offset2D, default_anim_stage, disappear_anim_stage, radius_factor)
{
    if(!radius_factor) radius_factor = 1.0;  // this makes radius_factor 1.0 as default IF user has NOT supplied it as a parameter

    var text_start = this.fAdd2DEquationNoPopLine(eq_id_start, start_point_2d_idx_t0, end_point_2d_idx_t0, t_interpolation_parameter,  radius_factor);
    var text_end   = this.fAdd2DEquationNoPopLine(eq_id_end, start_point_2d_idx_t1, end_point_2d_idx_t1, t_interpolation_parameter,  radius_factor);
    var text_anim = this.fAdd2DAnimatedEquationNoPop(text_start, text_end, eq_id_anim, milliseconds, repeats, SAM_INTERPOLATION_SMOOTHSTEP, true);

    // create default bool arrays: based on default_anim_stage, which is the stage when the text is animated
    var end_array = [];
    var anim_array = [];
    for(var q=0; q<=disappear_anim_stage; q++)
    {
        if(q == default_anim_stage)   anim_array.push(true);
        else                          anim_array.push(false);
        if(q < disappear_anim_stage)
        {
           if(q < default_anim_stage+1)  end_array.push(false);
           else                          end_array.push(true);
        }
	    else
	    {
           end_array.push(false);
	    }
    }
    this.fSetVisibilityBooleans(text_end, end_array);
    this.fSetAnimatedObjectVisibilityBooleans(text_anim, anim_array);

    // as an alternative, the user can get these and set the visibility booleans henself (him/her = hen ;-)
    return {start_id:text_start, anim_id:text_anim, end_id: text_end};
};

SamIllustration3DObj.prototype.fAddComplexAnimated3DEquation = function(eq_id_start, eq_id_anim, eq_id_end,
    start_point_3d_idx_t0, end_point_3d_idx_t0, start_point_3d_idx_t1, end_point_3d_idx_t1, t_interpolation_parameter, radius_factor,
    milliseconds, repeats, default_anim_stage)
{
    var text_start = this.fAdd3DEquationNoPopLine(eq_id_start, start_point_3d_idx_t0, end_point_3d_idx_t0, t_interpolation_parameter, radius_factor);
    var text_end   = this.fAdd3DEquationNoPopLine(eq_id_end, start_point_3d_idx_t1, end_point_3d_idx_t1, t_interpolation_parameter, radius_factor);
    var text_anim  = this.fAddAnimated3DPixelEquation(text_start, text_end, eq_id_anim, milliseconds, repeats, SAM_INTERPOLATION_SMOOTHSTEP, true);

    // create default bool arrays: based on default_anim_stage, which is the stage when the text is animated
    var end_array = [];
    var anim_array = [];
    for(var q=0; q<=default_anim_stage+1; q++)
    {
        if(q != default_anim_stage)   anim_array.push(false);
        else                          anim_array.push(true);
        if(q != default_anim_stage+1) end_array.push(false);
        else                          end_array.push(true);
    }
    this.fSetVisibilityBooleans(text_end, end_array);
    this.fSetAnimatedObjectVisibilityBooleans(text_anim, anim_array);

    // as an alternative, the user can get these and set the visibility booleans henself (him/her = hen ;-)
    return {start_id:text_start, anim_id:text_anim, end_id: text_end};
};

// add an animated equation in 2D
SamIllustration3DObj.prototype.fAddAnimatedPixelEquation = function(equation_idx1, equation_idx2, animation_reference_number, milli_seconds_per_anim, num_repeats, interpolation_type, display_equation_at_end)
{
    var anim_equation;
    anim_equation = {};
    // the following four lines are just for developing our interactive illustrations...may help find errors when setting up a new illustration
    if(equation_idx1>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimatedPixelEquation equation_idx1 too big...");
    if(equation_idx2>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimatedPixelEquation equation_idx2 too big...");
    if(this.mObjects[equation_idx1].mObjectType != SAM_OBJECT_TYPE_PIXEL_EQUATION) console.log("SamIllustration3DObj.fAddAnimatedPixelEquation equation_idx1 is not a EQUATION...");
    if(this.mObjects[equation_idx2].mObjectType != SAM_OBJECT_TYPE_PIXEL_EQUATION) console.log("SamIllustration3DObj.fAddAnimatedPixelEquation equation_idx2 is not a EQUATION...");
    anim_equation.mObjectType = SAM_OBJECT_TYPE_PIXEL_EQUATION;
    anim_equation.mIsAnimated = true;
    anim_equation.mObjectIdx1 = equation_idx1;
    anim_equation.mObjectIdx2 = equation_idx2;
    anim_equation.mVisibilityBooleans = [];                 // this one is for indicating when to interpolate
    anim_equation.mDisplayObjectAtEnd = display_equation_at_end;
    anim_equation.mTimer = new SamTimerObj(milli_seconds_per_anim, num_repeats, interpolation_type);

    // This is special code for animated equations (not needed for lines, etc)
    anim_equation.mAnimatedEquationID = animation_reference_number; //this.mNumberOfAnimatedEquations;
    this.mNumberOfAnimatedEquations++;

    // Now push object
    anim_equation.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(anim_equation);
    return this.mObjects.length-1;
};

// add an animated 3D equation
SamIllustration3DObj.prototype.fAddAnimated3DPixelEquation = function(equation_idx1, equation_idx2, animation_reference_number, milli_seconds_per_anim, num_repeats, interpolation_type, display_equation_at_end)
{
    var anim_equation;
    anim_equation = {};
    // the following four lines are just for developing our interactive illustrations...may help find errors when setting up a new illustration
    if(equation_idx1>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimated3DPixelEquation equation_idx1 too big...");
    if(equation_idx2>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimated3DPixelEquation equation_idx2 too big...");
    if(this.mObjects[equation_idx1].mObjectType != SAM_OBJECT_TYPE_3D_PIXEL_EQUATION) console.log("SamIllustration3DObj.fAddAnimatedPixelEquation equation_idx1 is not a 3D EQUATION...");
    if(this.mObjects[equation_idx2].mObjectType != SAM_OBJECT_TYPE_3D_PIXEL_EQUATION) console.log("SamIllustration3DObj.fAddAnimatedPixelEquation equation_idx2 is not a 3D EQUATION...");
    anim_equation.mObjectType = SAM_OBJECT_TYPE_3D_PIXEL_EQUATION;
    anim_equation.mIsAnimated = true;
    anim_equation.mObjectIdx1 = equation_idx1;
    anim_equation.mObjectIdx2 = equation_idx2;
    anim_equation.mVisibilityBooleans = [];                 // this one is for indicating when to interpolate
    anim_equation.mDisplayObjectAtEnd = display_equation_at_end;
    anim_equation.mTimer = new SamTimerObj(milli_seconds_per_anim, num_repeats, interpolation_type);

    // This is special code for animated equations (not needed for lines, etc)
    anim_equation.mAnimatedEquationID = animation_reference_number; //this.mNumberOfAnimatedEquations;
    this.mNumberOfAnimatedEquations++;

    // Now push object
    anim_equation.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(anim_equation);
    return this.mObjects.length-1;
};


// add an animated line (from one line to another...) (interpolating position and color)
SamIllustration3DObj.prototype.fAddAnimatedText = function(text_idx1, text_idx2, milli_seconds_per_anim, num_repeats, interpolation_type, display_text_at_end)
{
    var anim_text;
    anim_text = {};
    // the following two lines are just for developing our interactive illustrations...
    // ...may help find errors when setting up a new illustration
    if(text_idx1>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimatedText text_idx1 too big...");
    if(text_idx2>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimatedText text_idx2 too big...");
    if(this.mObjects[text_idx1].mObjectType != SAM_OBJECT_TYPE_TEXT_2D) console.log("SamIllustration3DObj.fAddAnimatedLine text_idx1 is not a TEXT...");
    if(this.mObjects[text_idx2].mObjectType != SAM_OBJECT_TYPE_TEXT_2D) console.log("SamIllustration3DObj.fAddAnimatedLine text_idx2 is not a TEXT...");
    anim_text.mObjectType = SAM_OBJECT_TYPE_TEXT_2D;
    anim_text.mIsAnimated = true;
    anim_text.mObjectIdx1 = text_idx1;
    anim_text.mObjectIdx2 = text_idx2;
    anim_text.mVisibilityBooleans = [];                 // this one is for indicating when to interpolate
    anim_text.mDisplayObjectAtEnd = display_text_at_end;
    anim_text.mTimer = new SamTimerObj(milli_seconds_per_anim, num_repeats, interpolation_type);
    anim_text.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(anim_text);
    return this.mObjects.length-1;
};

SamIllustration3DObj.prototype.fRecomputeMaxVisibilityLength = function()
{
    var q;
    var max_len = 0;
    for(q=0; q<this.mObjects.length; q++)
    {
        var line = this.mObjects[q];
        max_len = Math.max(max_len, line.mVisibilityBooleans.length);
    }
    this.mParentCanvas.mSamObj.mMaxAnimationLength = max_len;
};

SamIllustration3DObj.prototype.fSetVisibilityBooleans = function(obj_idx, array_of_booleans)
{
    this.mObjects[obj_idx].mVisibilityBooleans = array_of_booleans;
    this.fRecomputeMaxVisibilityLength();
};

SamIllustration3DObj.prototype.fSetSortBoolean = function(obj_idx, value)
{
    this.mObjects[obj_idx].mSortThisInDepth = value;
};

SamIllustration3DObj.prototype.fSet2DInteractivityBooleans = function(point2D_idx, array_of_booleans)
{
    this.mPoints2D[point2D_idx].mInteractivityBooleanArray = array_of_booleans;
};

SamIllustration3DObj.prototype.fSet3DInteractivityBooleans = function(point3D_idx, array_of_booleans)
{
    this.mPoints3D[point3D_idx].mInteractivityBooleanArray = array_of_booleans;
};

SamIllustration3DObj.prototype.fSetAnimatedObjectVisibilityBooleans = function(anim_line_idx, array_of_booleans)
{
    this.mObjects[anim_line_idx].mVisibilityBooleans = array_of_booleans;
    this.fRecomputeMaxVisibilityLength();
};

// setup event listeners callbacks for SamIllustration3DObj
SamIllustration3DObj.prototype.fSetupSimple2DEventListeners = function()
{
    var canvas = this.mParentCanvas;
    canvas.addEventListener("mousedown",   samIllustration3DMouseDown, false);
    canvas.addEventListener("mousemove",   samIllustration3DMouseXY, false);
    canvas.addEventListener("mouseup",     samIllustration3DMouseUp, false);
    canvas.addEventListener("touchstart",  samIllustration3DTouchDown, false);
    canvas.addEventListener("touchmove",   samIllustration3DTouchXY, true);
    canvas.addEventListener("touchend",    samIllustration3DTouchUp, false);
    canvas.addEventListener("touchcancel", samIllustration3DTouchUp, false);
};

const gClickTestRadius = 12;        // in pixels -- scaling is happening below in code

SamIllustration3DObj.prototype.fFindInteractionPoint = function()
{
    var samobj = this.mParentCanvas.mSamObj;
    var pixelpos;
    if(samobj.mLeftMouseIsDown==0) return;

    var mx = samobj.mMouseCoordX;
    var my = samobj.mMouseCoordY;
    var sx = mx * gScaleFactor;
    var sy = my * gScaleFactor;
    var p3d, q, ptx, pty, value1D_1, value1D_2, value1D_3, deltaX, deltaY,idx1,idx2, dist2;
    var smallest_2Ddistance2, smallest_3Ddistance2;

    var rad2 = gClickTestRadius * gPointScale * gScaleFactor;
    rad2 = rad2 * rad2;

    // test the 2D points first
    samobj.mPressedOn2DPointIdx = -1;
    smallest_2Ddistance2 = rad2;
    for(q=0; q < this.mPoints2D.length; q++)
    {
    	if(this.fIsInteractible(this.mPoints2D[q].mInteractivityBooleanArray))
	    {
            idx1 = this.mPoints2D[q].mValueIdx1;
            idx2 = this.mPoints2D[q].mValueIdx2;
            ptx = this.fGet1DPointValue(idx1);
            pty = this.fGet1DPointValue(idx2);
            // This is when we normalize the vector if we should.
            if( this.mPoints2D[q].mNormalize == 1)
            {
		// Make sure neither point is a function already
                var xobj = this.mValues1D[idx1];
                var yobj = this.mValues1D[idx2];
                if( !xobj.mIsFunctionOfTwo1DPoints && !yobj.mIsFunctionOfTwo1DPoints)
		{
		   // Now normalize
                   var scale = Math.sqrt(ptx*ptx + pty*pty);
                   // Put in normalized values
                   xobj.mValue = [ptx/scale];
                   yobj.mValue = [pty/scale];
                   // Fetch values again
                   ptx = this.fGet1DPointValue(idx1);
                   pty = this.fGet1DPointValue(idx2);
		}
            }
            value1D_1 = this.mValues1D[idx1];
            value1D_2 = this.mValues1D[idx2];
            if(value1D_1.mCanMove || value1D_2.mCanMove)                    // only move point if at least one is move:able
            {
		        pixelpos = samToPixelCoord(this.mParentCanvas, ptx, pty);
		        deltaX = sx - pixelpos.x;
		        deltaY = sy - pixelpos.y;
		        dist2 = deltaX*deltaX  + deltaY*deltaY;
		        if(dist2 < smallest_2Ddistance2)
		        {
                    smallest_2Ddistance2 = dist2;
                    samobj.mPressedOn2DPointIdx = q;
		        }
            }
	    }
    }
    // then test the 3D points
    samobj.mPressedOn3DPointIdx = -1;
    smallest_3Ddistance2 = rad2;
    for(q=0; q < this.mPoints3D.length; q++)
    {
	    if(this.fIsInteractible(this.mPoints3D[q].mInteractivityBooleanArray))
	    {
            p3d = this.mPoints3D[q];
            ptx = p3d.mProjectedPosition.x;
            pty = p3d.mProjectedPosition.y;
            value1D_1 = this.mValues1D[p3d.mValueIdx1];
            value1D_2 = this.mValues1D[p3d.mValueIdx2];
            value1D_3 = this.mValues1D[p3d.mValueIdx3];
            if(value1D_1.mCanMove || value1D_2.mCanMove || value1D_3.mCanMove)      // only move point if at least one is move:able
            {
		        pixelpos = samToPixelCoord(this.mParentCanvas, ptx, pty);
		        deltaX = sx - pixelpos.x;
		        deltaY = sy - pixelpos.y;
		        dist2 = deltaX*deltaX  + deltaY*deltaY;
		        //console.log("dist[" + q + "] = " + dist2);
		        if(dist2 < smallest_3Ddistance2)
		        {
                    smallest_3Ddistance2 = dist2;
                    samobj.mPressedOn3DPointIdx = q;
		        }
            }
	    }
    }

    samobj.mPressedOnCameraIcon = -1;
    // Now test against the camera icon
    var doesHaveMovingCamera = this.mCameras.length==0 ? false : this.fGetCurrentCamera().mCameraRotationType != CAMERA_NO_MOVEMENT;
    if(doesHaveMovingCamera)
    {
        deltaX = sx - samobj.mCameraIconX;
        deltaY = sy - samobj.mCameraIconY;
        dist2 = deltaX*deltaX  + deltaY*deltaY;
        if(dist2 < rad2)
        {
	        samobj.mPressedOnCameraIcon = 1;
        }
    }

    var illustration = samobj.mSamIllustration3DObj;
    var w = gYoutubeIconImage.width;
    var h = gYoutubeIconImage.height;
    if(illustration.mVideoLink != "" && gYoutubeIconImage != undefined && w >=0  && h >=0)
    {
        if(sx >= illustration.mVideoIconX && sx <= illustration.mVideoIconX + w &&
           sy >= illustration.mVideoIconY && sy <= illustration.mVideoIconY + h)
        {
            // open a new browser window with videos
            window.open(illustration.mVideoLink,'Youtube from www.immersivemath.com','width=960,height=540,resizable=yes');
        }
    }

    // did we find both a 2D point and a 3D point?
    if(samobj.mPressedOn2DPointIdx >= 0 && samobj.mPressedOn3DPointIdx >=0)
    {
        // if so, we chose the one with the smallest dist
        if(smallest_2Ddistance2 < smallest_3Ddistance2) samobj.mPressedOn3DPointIdx = -1;
        else                                            samobj.mPressedOn2DPointIdx = -1;
    }
};

SamIllustration3DObj.prototype.fSetVideoLink = function(video_link_string)
{
    this.mVideoLink = video_link_string;
};

// check for clicking on the camera icon --- this is only done on the "mouse up" command
// to avoid that the toggle happens several times. 
SamIllustration3DObj.prototype.fCheckCameraIconClick = function()
{
    var samobj = this.mParentCanvas.mSamObj;
    var mx = samobj.mMouseCoordX;
    var my = samobj.mMouseCoordY;
    var deltaX, deltaY, dist2;

    // Now test against the camera icon
    var doesHaveMovingCamera = this.mCameras.length==0 ? false : this.fGetCurrentCamera().mCameraRotationType != CAMERA_NO_MOVEMENT;
    if(doesHaveMovingCamera)
    {
    	// in any case we cannot be pressing this anymore.
    	samobj.mPressedOnCameraIcon = 1;

        deltaX = mx - samobj.mCameraIconX/gScaleFactor;
        deltaY = my - samobj.mCameraIconY/gScaleFactor;
        dist2 = deltaX*deltaX  + deltaY*deltaY;
        var rad2 = gClickTestRadius * gPointScale;
        rad2 = rad2 * rad2;
        if(dist2 < rad2)
        {
	        if(samobj.mIsRotating != 1)
		        samobj.mIsRotating = 1;
	        else
		        samobj.mIsRotating = -1;
        }
    }
};

// this is just a helper function for the graphics framework. NOT to be used inside the javascript code for the chapters (hence, I removed the f in front of the func)
SamIllustration3DObj.prototype.getValueIndex = function(p)     // arg is one from the mValues1d
{
    var idx = this.mParentCanvas.mSamObj.mCurrentAnimationStep;
    if(idx >= p.mValue.length) idx = p.mValue.length-1;
    return idx;
};

SamIllustration3DObj.prototype.fUpdateInteractionPoint1D = function(mouse_value, value1Didx)
{
    // are we allowed to move this point?
    var value1D = this.mValues1D[value1Didx];
    var idx;
    if(value1D.mCanMove)
    {
        if(value1D.mIsFunctionOfTwo1DPoints)    // this means we need to update one of the values of the two argument of the function
        {
            var prev_coord = this.fGet1DPointValue(value1Didx);
            var diff = mouse_value - prev_coord;
            // TODO: handle more cases than simply A = B + C, where A=moveable, and B=moveable, C=not_moveable or B=not_moveable, C=moveable
            if(value1D.mFunction == SAM_FUNC_ADD)
            {
                var p1 = this.mValues1D[value1D.mFunctionPointIdx1];
                var p2 = this.mValues1D[value1D.mFunctionPointIdx2];
                if(!p1.mIsFunctionOfTwo1DPoints && p1.mCanMove && !p2.mCanMove)
                {
                    idx = this.getValueIndex(p1);
                    p1.mValue[idx] += diff;
                }
                else if(!p2.mIsFunctionOfTwo1DPoints && !p1.mCanMove && p2.mCanMove)
                {
                    idx = this.getValueIndex(p2);
                    p2.mValue[idx] += diff;
                }
                /*  // keeping the old code here unless the above breaks something
                if(!p1.mIsFunctionOfTwo1DPoints && !p2.mIsFunctionOfTwo1DPoints)
                {
                    if(p1.mCanMove && !p2.mCanMove)
                    {
                        p1.mValue += diff;
                    }
                    else if(!p1.mCanMove && p2.mCanMove)
                    {
                        p2.mValue += diff;
                    }
                }
                */
            }
        }
        else
        {
            idx = this.getValueIndex(value1D);
            value1D.mValue[idx] = mouse_value;
        }
    }
};

SamIllustration3DObj.prototype.fMoveInteractionPoint = function()
{
    var samobj = this.mParentCanvas.mSamObj;
    if(samobj.mLeftMouseIsDown==0) return;

    var paperpos = samToPaperCoord(this.mParentCanvas, samobj.mMouseCoordX*gScaleFactor, samobj.mMouseCoordY*gScaleFactor);
    var mtx = paperpos.x;
    var mty = paperpos.y;

    // if we did not previously press on a point (2D or 3D), then the user has clicked and is moving the mouse/touch...
    // ...and suddenly, we may hit a point, and therefore, we need to check if we hit a point with fFindInteractionPoint().
    if(samobj.mPressedOn2DPointIdx < 0 && samobj.mPressedOn3DPointIdx < 0)
    {
        this.fFindInteractionPoint();
    }

    if(samobj.mPressedOn2DPointIdx >= 0)        // we already pressed on a 2D interaction point
    {
        var pidx = samobj.mPressedOn2DPointIdx;
        this.fUpdateInteractionPoint1D(mtx, this.mPoints2D[pidx].mValueIdx1);
        this.fUpdateInteractionPoint1D(mty, this.mPoints2D[pidx].mValueIdx2);
    }
    else if (samobj.mPressedOn3DPointIdx >= 0)  // or did we press a 3D interaction point?
    {
        this.fUpdate3DInteractionPoint(mtx, mty, samobj.mPressedOn3DPointIdx);
    }
};

// this one is basically the same loop as in fFindInteractionPoint()
SamIllustration3DObj.prototype.fRenderInteractionPoints = function()
{
    var canvas = this.mParentCanvas;
    var ctx = canvas.getContext("2d");
    var samobj = canvas.mSamObj;

    if(samobj.mLeftMouseIsDown==0) return;
    if(samobj.mPressedOn2DPointIdx >=0 || samobj.mPressedOn3DPointIdx >= 0 || samobj.mPressedOnCameraIcon >= 0) return;

    // if user presses mouse button, not not close enough to any of the interaction points,
    // then draw a circle around each interaction point
    var p3d, q, ptx, pty, value1D_1, value1D_2, value1D_3, idx1,idx2;
    var rad2 = gClickTestRadius*0.25;
    // test the 2D points first
    samobj.mPressedOn2DPointIdx = -1;
    for(q=0; q < this.mPoints2D.length; q++)
    {
 	    if(this.fIsInteractible(this.mPoints2D[q].mInteractivityBooleanArray))
	    {
	        idx1 = this.mPoints2D[q].mValueIdx1;
            idx2 = this.mPoints2D[q].mValueIdx2;
            ptx = this.fGet1DPointValue(idx1);
            pty = this.fGet1DPointValue(idx2);
            value1D_1 = this.mValues1D[idx1];
            value1D_2 = this.mValues1D[idx2];
            if(value1D_1.mCanMove || value1D_2.mCanMove)                    // only move point if at least one is move:able
            {
		        samRenderCircle(canvas, ctx, ptx, pty, gClickTestRadius*gScaleFactor, 5.0, "rgba(50,50,50,0.5)", "rgb(0,0,0)", false);
//		        samRenderCircle(canvas, ctx, ptx, pty, gClickTestRadius*gScaleFactor, 1.0, "rgba(150,150,150,0.5)", "rgb(0,0,0)", false);
		        samRenderCircle(canvas, ctx, ptx, pty, rad2, 0.0, "rgba(150,150,150,0.5)", "rgba(0,0,0,0.5)", true);
            }
	    }
    }
    // then test the 3D points
    samobj.mPressedOn3DPointIdx = -1;
    for(q=0; q < this.mPoints3D.length; q++)
    {
 	    if(this.fIsInteractible(this.mPoints3D[q].mInteractivityBooleanArray))
	    {
            p3d = this.mPoints3D[q];
            ptx = p3d.mProjectedPosition.x;
            pty = p3d.mProjectedPosition.y;
            value1D_1 = this.mValues1D[p3d.mValueIdx1];
            value1D_2 = this.mValues1D[p3d.mValueIdx2];
            value1D_3 = this.mValues1D[p3d.mValueIdx3];
            if(value1D_1.mCanMove || value1D_2.mCanMove || value1D_3.mCanMove)      // only move point if at least one is move:able
            {
		        samRenderCircle(canvas, ctx, ptx, pty, gClickTestRadius*gScaleFactor, 5.0, "rgba(50,50,50,0.5)", "rgb(0,0,0)", false);
//		        samRenderCircle(canvas, ctx, ptx, pty, gClickTestRadius*gScaleFactor, 1.0, "rgba(150,150,150,0.5)", "rgb(0,0,0)", false);
		        samRenderCircle(canvas, ctx, ptx, pty, rad2, 0.0, "rgba(150,150,150,0.5)", "rgba(0,0,0,0.5)", true);
            }
	    }
    }
    var doesHaveMovingCamera = this.mCameras.length==0 ? false : this.fGetCurrentCamera().mCameraRotationType != CAMERA_NO_MOVEMENT;
    if(doesHaveMovingCamera)
    {
        var camcoord = samToPaperCoord(canvas, samobj.mCameraIconX, samobj.mCameraIconY);
        samRenderCircle(canvas, ctx, camcoord.x, camcoord.y, gClickTestRadius*gScaleFactor, 5.0, "rgba(50,50,50,0.5)", "rgb(0,0,0)", false);
//        samRenderCircle(canvas, ctx, camcoord.x, camcoord.y, gClickTestRadius*gScaleFactor, 1.0, "rgba(150,150,150,0.5)", "rgb(0,0,0)", false);
        samRenderCircle(canvas, ctx, camcoord.x, camcoord.y, rad2, 0.0, "rgba(150,150,150,0.5)", "rgba(0,0,0,0.5)", true);
    }
};

// helper function: returns the end points of a line...
SamIllustration3DObj.prototype.fGet2DLineEndPoints = function(line_idx)
{
    // making it easier to find errors while constructing new illustrations:
    if(line_idx >= this.mObjects.length) console.log("SamIllustration3DObj.fGet2DLineEndPoints line_idx too big...");
    var x0, y0, x1, y1;
    var line = this.mObjects[line_idx];

    var pidx1 = line.mPointIdx1;
    var pidx2 = line.mPointIdx2;

    // get the points
    var point1 = this.mPoints2D[pidx1];
    var point2 = this.mPoints2D[pidx2];

    // get the 1D values
    x0 = this.fGet1DPointValue(point1.mValueIdx1);
    y0 = this.fGet1DPointValue(point1.mValueIdx2);
    x1 = this.fGet1DPointValue(point2.mValueIdx1);
    y1 = this.fGet1DPointValue(point2.mValueIdx2);

    return {x0:x0, y0:y0, x1:x1, y1:y1};
};

SamIllustration3DObj.prototype.fGet2DPoint = function(point_idx)
{
    var x, y;
    var point = this.mPoints2D[point_idx];
    x = this.fGet1DPointValue(point.mValueIdx1);
    y = this.fGet1DPointValue(point.mValueIdx2);
    return {x:x, y:y};
};

SamIllustration3DObj.prototype.fGet3DPoints = function(point_idx)
{
    var x, y;
    var point = this.mPoints3D[point_idx];
    x = this.fGet1DPointValue(point.mValueIdx1);
    y = this.fGet1DPointValue(point.mValueIdx2);
    z = this.fGet1DPointValue(point.mValueIdx3);
    return {x:x, y:y, z:z};
};

SamIllustration3DObj.prototype.fGet2DProjectedPoint = function(point_3D_idx)
{
    var point = this.mPoints3D[point_3D_idx];
    return {x:point.mProjectedPosition.x, y:point.mProjectedPosition.y};
};

SamIllustration3DObj.prototype.fIsVisible = function(visibility_booleans)
{
    var curr_anim_step = this.mParentCanvas.mSamObj.mCurrentAnimationStep;
    if(visibility_booleans.length == 0) return true;
    else if(curr_anim_step < visibility_booleans.length )
    {
        return visibility_booleans[curr_anim_step];
    }
    else return visibility_booleans[visibility_booleans.length - 1];
};

SamIllustration3DObj.prototype.fIsInteractible = function(interactivity_booleans)
{
    var curr_anim_step = this.mParentCanvas.mSamObj.mCurrentAnimationStep;
    if(interactivity_booleans.length == 0) return true;
    else if(curr_anim_step < interactivity_booleans.length )
    {
        return interactivity_booleans[curr_anim_step];
    }
    else return interactivity_booleans[interactivity_booleans.length - 1];
};

SamIllustration3DObj.prototype.fGenerateTextString = function(text)
{
    var str = "";
    var num_dec = text.mNumDecimals;
    if(!text.mPrintOutOperation)    // this is the usual mode of operation: just merge the array of text and numbers into an array
    {
        // now loop over array, and add all strings, but if we encounter an integer, use it as an index into our 1D points
        // and round of to fixed number of decimals
        var loop = text.mArrayOfTextAndNumbers.length;
        for(var q=0; q<loop; q++)
        {
            if(typeof(text.mArrayOfTextAndNumbers[q]) == "string" )
            {
                str += text.mArrayOfTextAndNumbers[q];
            }
            else
            {
                var float_val = this.fGet1DPointValue(text.mArrayOfTextAndNumbers[q]);
                str += float_val.toFixed(num_dec);
            }
        }
    }
    else        // here, we want to print out the mathematical operation: e.g 4+-1=3 --> 4-1=3
    {
        // in this printing mode, we expect that the array consists of a single number, which is an index
        // and the index should point to a value that is being computed as a function of two other values
        // and we want to create a string that shows this entire evaluation
        var idx = text.mArrayOfTextAndNumbers[0];
        var point1D = this.mValues1D[idx];
        if (!point1D.mIsFunctionOfTwo1DPoints)
        {
            str += this.fGet1DPointValue(idx).toFixed(num_dec);         // this should not really happen...
        }
        else
        {
            // note to self: have not added SAM_FUNC_FONT_HEIGHT/WIDTH here... not needed.
            var idx1 = point1D.mFunctionPointIdx1;
            var idx2 = point1D.mFunctionPointIdx2;
            var value1 = this.fGet1DPointValue(idx1);                   // recursive call...
            var value2 = this.fGet1DPointValue(idx2);                   // recursive call...

            var factor = Math.pow(10, num_dec);
            var one_div_factor = num_dec == 0 ? 1.0 : 1.0 / factor;
            value1 = Math.round(value1 * factor) * one_div_factor;      // our own rounding
            value2 = Math.round(value2 * factor) * one_div_factor;      // our own rounding
            var func_value;
            switch (point1D.mFunction)
            {
                case SAM_FUNC_ADD:                      // output is defined as the sum of the two 1D points
                    func_value = value1 + value2;       // compute the value our selves, since we need correct rounding on result!
                    str += value1.toFixed(num_dec);
                    if(value2>=0.0) str += "+";         // i.e., do not add a "+" when value2 is negative
                    str += value2.toFixed(num_dec);
                    break;
                case SAM_FUNC_SUB:                      // output is defined as the subtraction
                    func_value = value1 - value2;
                    str += value1.toFixed(num_dec);
                    if(value2<0.0)                      // value2 is negative, and being subtracted, so should display a "+"
                    {
                        str += "+";
                        str += (-value2).toFixed(num_dec);
                    }
                    else
                    {
                        str += "-";
                        str += value2.toFixed(num_dec);
                    }
                    break;
                case SAM_FUNC_MUL:                          // output is defined as the multiplication
                    func_value = value1 * value2;
                    str += "SAM_FUNC_MUL TBD";
                    break;
                case SAM_FUNC_DIV:                          // output is defined as the division
                    func_value = value1 / value2;
                    str += "SAM_FUNC_MUL TBD";
                    break;
                case SAM_FUNC_SIGN_OF_A_TIMES_B:            // output is defined as sign(A)*B
                    func_value = value1 >= 0 ? value2 : -value2;
                    str += "SAM_FUNC_SIGN_OF_A_TIMES_B TBD";
                    break;
                case SAM_FUNC_NEG_SIGN_OF_A_TIMES_B:        // output is defined as -sign(A)*B
                    str += "SAM_FUNC_NEG_SIGN_OF_A_TIMES_B";
                    func_value = value1 <= 0 ? value2 : -value2;
                    break;
                case SAM_FUNC_MEAN:                         // output is defined as the sum of the two 1D points
                    func_value = (value1 + value2)/2.0;     // compute the value our selves, since we need correct rounding on result!
                    str += value1.toFixed(num_dec);
                    if(value2>=0.0) str += "+";             // i.e., do not add a "+" when value2 is negative
                    str += value2.toFixed(num_dec);
                    break;
                case SAM_FUNC_SQRT:
                    func_value = Math.sqrt(value1);
                    str += "SAM_FUNC_SQRT TBD";
                    break;
                case SAM_FUNC_BOOLEAN_IS_POSITIVE:          // output only depends on the first parameter: if value>=0.0 --> 1.0, otherwise 0.0
                    if(value1 < 0.0) func_value = 0.0;
                    else             func_value = 1.0;
                    str += "SAM_FUNC_BOOLEAN_IS_POSITIVE TBD";
                    break;
                case SAM_FUNC_COPY:
                    func_value  = value1;                   // simply copy the value -- useful when you have a mCanMove value, and...
                    str += func_value.toFixed(num_dec);     // ...want to create a copy that cannot move
                    break;
                case SAM_FUNC_COSINE:
                    func_value = Math.cos(value1);
                    str += "cos(" + value1.toFixed(num_dec) + ")";
                    break;
                case SAM_FUNC_SINE:
                    func_value = Math.sin(value1);
                    str += "sin(" + value1.toFixed(num_dec) + ")";
                    break;
                case SAM_FUNC_ATAN2:
                    func_value = Math.atan2(value1, value2);
                    str += "SAM_FUNC_ATAN2 TBD";
                    break;
                case SAM_FUNC_ABS:
                    func_value = Math.abs(value1);
                    str += "SAM_FUNC_ABS TBD";
                    break;
            }
            str += "=";
            str += func_value.toFixed(num_dec);
        }
    }
    return str;
};

SamIllustration3DObj.prototype.fRenderTextArray = function(ctx, text, center_pos, text_pos, textcolor, is_animated)
{
    // check if we are visible...
    if(!is_animated && !this.fIsVisible(text.mVisibilityBooleans)) return;

    var pixel_pos = samToPixelCoord(this.mParentCanvas, center_pos.x, center_pos.y);

    if(text.mOffsetIdx != -1)
    {
	    var offset2DPoint = this.fGet2DPoint(text.mOffsetIdx);
        pixel_pos.x += offset2DPoint.x;
        pixel_pos.y += offset2DPoint.y;
    }

    var str = this.fGenerateTextString(text);

    if(text.mAlignTextX == "wrt_to_text_point")
    {
        if(text_pos.x >= 0.0) ctx.textAlign = "left";
        else ctx.textAlign = "right";
    }
    else
    {
        ctx.textAlign = text.mAlignTextX;
    }

    if(text.mAlignTextY == "wrt_to_text_point")
    {
        if(text_pos.y >= 0.0) ctx.textBaseline = "bottom";
        else ctx.textBaseline = "top";
    }
    else
    {
        ctx.textBaseline = text.mAlignTextY;
    }
    // stroke the text with white text first, and then render with the desired color
    // this makes the text stand out more, if, e.g., the text appears on top of the x-axis
    ctx.font = text.mFont;
//    ctx.strokeStyle = "rgba(255,255,255,1.0)";
//    ctx.strokeText(str, pixel_pos.x, pixel_pos.y);      // TODO OPT: should remove this, since it does not make it much prettier, but save 5% total time when run in FireFox...
    ctx.fillStyle = textcolor;
    ctx.fillText(str, pixel_pos.x, pixel_pos.y);
};

SamIllustration3DObj.prototype.fRenderSVGequation = function(ctx, SVGequation)
{
    var test_img = new Image;
    var center_2D_point= this.fGet2DPoint(SVGequation.mCenterIdx);
    var center_pix = samToPixelCoord(this.mParentCanvas, center_2D_point.x, center_2D_point.y); // transform to pixel coordinates
    test_img.onload = function(){ ctx.drawImage(test_img, center_pix.x, center_pix.y) }; // put SVG top left corner in (center.x, center.y)
    test_img.src = "ellipse.svg";
};

// loop over all animated objects, and check if they are "visible" in the boolean visibility array,
// and if so, start the corresponding timer
SamIllustration3DObj.prototype.fStartAnimations = function()
{
    for(var q=0; q < this.mObjects.length; q++)
    {
        if(this.mObjects[q].mIsAnimated)
        {
            var anim_obj = this.mObjects[q];

            // check if we are visible...
            if(this.fIsVisible(anim_obj.mVisibilityBooleans))
            {
                //console.log("starting object animation...");
                anim_obj.mTimer.fStart();
            }
        }
    }
};

// render all the animated objects for this SamIllustration3DObj
SamIllustration3DObj.prototype.fRenderAnimatedObject = function(ctx, anim_obj)
{
    var center_pos, center_pos1, center_pos2;
    var radius1, radius2, radius;
    var line_width1, line_width2, line_width;
    var obj1, obj2;
    var div_name, e;

    // check if we are visible
    var visible = this.fIsVisible(anim_obj.mVisibilityBooleans);
    if(visible && (!anim_obj.mTimer.fIsDone() || anim_obj.mDisplayObjectAtEnd))
    {
        var t = anim_obj.mTimer.fGetInterpolatedTime();
        var one_minus_t = 1.0 - t;
        //console.log("render anim line is visible. Time: " + t);
        obj1 = this.mObjects[anim_obj.mObjectIdx1];
        obj2 = this.mObjects[anim_obj.mObjectIdx2];
        var interpolated_color = samInterpolateRGBStrings(t, obj1.mColor, obj2.mColor);

        if(anim_obj.mObjectType == SAM_OBJECT_TYPE_2D_LINE)
        {
            var endpoints1 = this.fGet2DLineEndPoints(anim_obj.mObjectIdx1);
            var endpoints2 = this.fGet2DLineEndPoints(anim_obj.mObjectIdx2);
            // perform the interpolation...
            // position first
            var x0 = one_minus_t * endpoints1.x0 + t * endpoints2.x0;
            var y0 = one_minus_t * endpoints1.y0 + t * endpoints2.y0;
            var x1 = one_minus_t * endpoints1.x1 + t * endpoints2.x1;
            var y1 = one_minus_t * endpoints1.y1 + t * endpoints2.y1;
            // interpolate color as well
            samRenderLine(this.mParentCanvas, ctx, x0, y0, x1, y1, interpolated_color,
                obj1.mLineWidth, obj1.mHasArrowHead, obj1.mIsDashed, obj1.mDashFill, obj1.mDashSpace);
        }
        else if(anim_obj.mObjectType == SAM_OBJECT_TYPE_2D_SINUS)
        {
            var endpoints1 = this.fGet2DLineEndPoints(anim_obj.mObjectIdx1);
            var endpoints2 = this.fGet2DLineEndPoints(anim_obj.mObjectIdx2);
            // The first line controls the start and stop point of the
            // sinus curve. 
           
            var x0 = endpoints1.x0;
            var y0 = endpoints1.y0;
            var x1 = endpoints1.x1;
            var y1 = endpoints1.y1;



	    // We are going to plot the sinus along the normal:
            var nx = -(y1-y0);
            var ny = (x1-x0);

	    // We have hidden the variables for controlling the 
	    // oscillation in the variables for the second line. 

//            var A = 0.3;
//            var ft = 2*Math.PI;

            var A = endpoints2.x0;
            var ft = endpoints2.y0;
            var phase = endpoints2.x1;

            var fs = Math.PI;
	    var numSegments = 100;
            for(var pp=0; pp < numSegments; pp++)
	    {
		p = pp/numSegments;
		var startx, starty, stopx, stopy;
                startx = (x1-x0)*(p) + x0 + A * Math.sin(fs*p) * Math.sin(ft*t+phase)* nx;
                starty = (y1-y0)*(p) + y0 + A * Math.sin(fs*p) * Math.sin(ft*t+phase)* ny;
                p = (pp+1)/numSegments;
                stopx = (x1-x0)*(p) + x0 + A * Math.sin(fs*p) * Math.sin(ft*t+phase) * nx;
                stopy = (y1-y0)*(p) + y0 + A * Math.sin(fs*p) * Math.sin(ft*t+phase) * ny;
		samRenderLine(this.mParentCanvas, ctx, startx, starty, stopx, stopy, interpolated_color,
                obj1.mLineWidth, obj1.mHasArrowHead, obj1.mIsDashed, obj1.mDashFill, obj1.mDashSpace);
            }

	    // Now draw a red circle half way out.
	    p = 0.5;
            startx = (x1-x0)*(p) + x0 + A * Math.sin(fs*p) * Math.sin(ft*t+phase)* nx;
            starty = (y1-y0)*(p) + y0 + A * Math.sin(fs*p) * Math.sin(ft*t+phase)* ny;
            samRenderCircle(this.mParentCanvas, ctx, startx, starty, 10, 1, RED_COLOR, RED_COLOR, true);

	    // If we have changed the animation period, update this after
	    // we have done everything else. 
            anim_obj.mTimer.mMilliSecondsPerAnimation = endpoints2.y1;
        }
        else if(anim_obj.mObjectType == SAM_OBJECT_TYPE_THREE_WEIGHTS)
        {
            var endpoints1 = this.fGet2DLineEndPoints(anim_obj.mObjectIdx1);
            var endpoints2 = this.fGet2DLineEndPoints(anim_obj.mObjectIdx2);
            var endpoints3 = this.fGet2DLineEndPoints(anim_obj.mObjectIdx3);
            var endpoints4 = this.fGet2DLineEndPoints(anim_obj.mObjectIdx4);

            // xxx
            var phases = this.fGet3DPoints(anim_obj.mObjectVec1);
            var amplitudes = this.fGet3DPoints(anim_obj.mObjectVec2);
            var eigenvalues = this.fGet3DPoints(anim_obj.mObjectVec3);
            var R_3x3 = anim_obj.mObjectMat3x3;
            
            var ft = 100.0

            var z1 = amplitudes.x * Math.sin(eigenvalues.x*t*ft+phases.x);
            var z2 = amplitudes.y * Math.sin(eigenvalues.y*t*ft+phases.y);
            var z3 = amplitudes.z * Math.sin(eigenvalues.z*t*ft+phases.z);

            var r11 = this.fGet1DPointValue(R_3x3.m00);
            var r12 = this.fGet1DPointValue(R_3x3.m01);
            var r13 = this.fGet1DPointValue(R_3x3.m02);
            var r21 = this.fGet1DPointValue(R_3x3.m10);
            var r22 = this.fGet1DPointValue(R_3x3.m11);
            var r23 = this.fGet1DPointValue(R_3x3.m12);
            var r31 = this.fGet1DPointValue(R_3x3.m20);
            var r32 = this.fGet1DPointValue(R_3x3.m21);
            var r33 = this.fGet1DPointValue(R_3x3.m22);

            var x1 = r11 * z1 + r12 * z2 + r13 * z3;
            var x2 = r21 * z1 + r22 * z2 + r23 * z3;
            var x3 = r31 * z1 + r32 * z2 + r33 * z3;

            samRenderLine(this.mParentCanvas, ctx, endpoints1.x0, endpoints1.y0, x1, endpoints1.y1, interpolated_color,
               obj1.mLineWidth, obj1.mHasArrowHead, obj1.mIsDashed, obj1.mDashFill, obj1.mDashSpace);
            samRenderLine(this.mParentCanvas, ctx, x1, endpoints2.y0, x2, endpoints2.y1, interpolated_color,
               obj1.mLineWidth, obj1.mHasArrowHead, obj1.mIsDashed, obj1.mDashFill, obj1.mDashSpace);
            samRenderLine(this.mParentCanvas, ctx, x2, endpoints3.y0, x3, endpoints3.y1, interpolated_color,
               obj1.mLineWidth, obj1.mHasArrowHead, obj1.mIsDashed, obj1.mDashFill, obj1.mDashSpace);
            samRenderLine(this.mParentCanvas, ctx, x3, endpoints4.y0, endpoints4.x1, endpoints4.y1, interpolated_color,
               obj1.mLineWidth, obj1.mHasArrowHead, obj1.mIsDashed, obj1.mDashFill, obj1.mDashSpace);

	    // Now draw a red circle half way out.
            samRenderCircle(this.mParentCanvas, ctx, x1, endpoints1.y1, 10, 1, RED_COLOR, RED_COLOR, true);
            samRenderCircle(this.mParentCanvas, ctx, x2, endpoints2.y1, 10, 1, RED_COLOR, RED_COLOR, true);
            samRenderCircle(this.mParentCanvas, ctx, x3, endpoints3.y1, 10, 1, RED_COLOR, RED_COLOR, true);

            if(0)
            { 
            var endpoints1 = this.fGet2DLineEndPoints(anim_obj.mObjectIdx1);
            var endpoints2 = this.fGet2DLineEndPoints(anim_obj.mObjectIdx2);
            // The first line controls the start and stop point of the
            // sinus curve. 
           
            var x0 = endpoints1.x0;
            var y0 = endpoints1.y0;
            var x1 = endpoints1.x1;
            var y1 = endpoints1.y1;



	    // We are going to plot the sinus along the normal:
            var nx = -(y1-y0);
            var ny = (x1-x0);

	    // We have hidden the variables for controlling the 
	    // oscillation in the variables for the second line. 

//            var A = 0.3;
//            var ft = 2*Math.PI;

            var A = endpoints2.x0;
            var ft = endpoints2.y0;
            var phase = endpoints2.x1;

            var fs = Math.PI;
	    var numSegments = 100;
            for(var pp=0; pp < numSegments; pp++)
	    {
		p = pp/numSegments;
		var startx, starty, stopx, stopy;
                startx = (x1-x0)*(p) + x0 + A * Math.sin(fs*p) * Math.sin(ft*t+phase)* nx;
                starty = (y1-y0)*(p) + y0 + A * Math.sin(fs*p) * Math.sin(ft*t+phase)* ny;
                p = (pp+1)/numSegments;
                stopx = (x1-x0)*(p) + x0 + A * Math.sin(fs*p) * Math.sin(ft*t+phase) * nx;
                stopy = (y1-y0)*(p) + y0 + A * Math.sin(fs*p) * Math.sin(ft*t+phase) * ny;
		samRenderLine(this.mParentCanvas, ctx, startx, starty, stopx, stopy, interpolated_color,
                obj1.mLineWidth, obj1.mHasArrowHead, obj1.mIsDashed, obj1.mDashFill, obj1.mDashSpace);
            }

	    // Now draw a red circle half way out.
	    p = 0.5;
            startx = (x1-x0)*(p) + x0 + A * Math.sin(fs*p) * Math.sin(ft*t+phase)* nx;
            starty = (y1-y0)*(p) + y0 + A * Math.sin(fs*p) * Math.sin(ft*t+phase)* ny;
            samRenderCircle(this.mParentCanvas, ctx, startx, starty, 10, 1, RED_COLOR, RED_COLOR, true);

	    // If we have changed the animation period, update this after
	    // we have done everything else. 
            anim_obj.mTimer.mMilliSecondsPerAnimation = endpoints2.y1;
            }
        }
        else if(anim_obj.mObjectType == SAM_OBJECT_TYPE_3D_LINE)
        {
            this.fRenderAnimated3DLine(ctx, t, anim_obj.mObjectIdx1, anim_obj.mObjectIdx2, interpolated_color);
        }
        else if(anim_obj.mObjectType == SAM_OBJECT_TYPE_TEXT_2D)
        {
            // we will just interpolate the position, and the color (not the actual text -- how would that even work?)
            center_pos1 = this.fGet2DPoint(obj1.mCenterIdx);
            center_pos2 = this.fGet2DPoint(obj2.mCenterIdx);
            var text_pos1   = this.fGet2DPoint(obj1.mTextIdx);
            var text_pos2   = this.fGet2DPoint(obj2.mTextIdx);
            center_pos = {};
            var text_pos = {};
            center_pos.x = one_minus_t * center_pos1.x + t * center_pos2.x;
            center_pos.y = one_minus_t * center_pos1.y + t * center_pos2.y;
            text_pos.x = one_minus_t * text_pos1.x + t * text_pos2.x;
            text_pos.y = one_minus_t * text_pos1.y + t * text_pos2.y;
            this.fRenderTextArray(ctx, obj1, center_pos, text_pos, interpolated_color, true);
        }
        else if(anim_obj.mObjectType == SAM_OBJECT_TYPE_CIRCLE_2D)
        {
            // cannot interpolate booleans, so we use the mIsFilled from obj1
            line_width1 = obj1.mLineWidth;
            line_width2 = obj2.mLineWidth;
            line_width = one_minus_t * line_width1 + t * line_width2;

            // center position is animated
            center_pos1 = this.fGet2DPoint(obj1.mCenterIdx);
            center_pos2 = this.fGet2DPoint(obj2.mCenterIdx);
            center_pos = {};
            center_pos.x = one_minus_t * center_pos1.x + t * center_pos2.x;
            center_pos.y = one_minus_t * center_pos1.y + t * center_pos2.y;

            var fill_color = samInterpolateRGBStrings(t, obj1.mFillColor, obj2.mFillColor);


            // radius is animated
            radius1 = obj1.mRadius;
            radius2 = obj2.mRadius;
            radius = one_minus_t * radius1 + t * radius2;

            if(obj1.mHasPixelRadius)    // render with radius in pixel coords
                samRenderCircle(this.mParentCanvas, ctx, center_pos.x, center_pos.y, radius, line_width, interpolated_color, fill_color, obj1.mIsFilled);
            else                        // radius in paper coords
            {
                // convert radius from paper coords to pixel coords
                var radius_tmp_in_pixels = samToPixelCoord(this.mParentCanvas, radius, 0.0);
                var zero_tmp_in_pixels = samToPixelCoord(this.mParentCanvas, 0.0, 0.0);
                var radius_in_pixels = radius_tmp_in_pixels.x - zero_tmp_in_pixels.x;
                samRenderCircle(this.mParentCanvas, ctx, center_pos.x, center_pos.y, radius_in_pixels, line_width, interpolated_color, fill_color, obj1.mIsFilled);
            }
        }
        else if(anim_obj.mObjectType == SAM_OBJECT_TYPE_3D_PIXEL_EQUATION)
        {
            this.fRenderAnimated3DEquation(anim_obj, obj1, obj2, t);
        }
        else if(anim_obj.mObjectType == SAM_OBJECT_TYPE_PIXEL_EQUATION)
        {
            this.fRenderAnimated2DEquation(anim_obj, obj1, obj2, t);
        }
        if(!anim_obj.mTimer.fIsDone()) this.fPostRedisplay(true);
    }
    if(!(visible && (!anim_obj.mTimer.fIsDone() || anim_obj.mDisplayObjectAtEnd)) &&
        (anim_obj.mObjectType == SAM_OBJECT_TYPE_PIXEL_EQUATION || anim_obj.mObjectType == SAM_OBJECT_TYPE_3D_PIXEL_EQUATION))
    {
        //obj1 = this.mObjects[anim_obj.mObjectIdx1];
        div_name = this.mParentCanvas.id + "_equation_" + anim_obj.mAnimatedEquationID + "_";
        e = document.getElementById(div_name);
        e.style.display = 'none';
    }
};

SamIllustration3DObj.prototype.fComputeDepthAnimatedObject = function(ctx, obj_idx)
{
    var anim_obj = this.mObjects[obj_idx];

    // check if we are visible
    var visible = this.fIsVisible(anim_obj.mVisibilityBooleans);
    if(visible && (!anim_obj.mTimer.fIsDone() || anim_obj.mDisplayObjectAtEnd))
    {
        var t = anim_obj.mTimer.fGetInterpolatedTime();

        if(anim_obj.mObjectType == SAM_OBJECT_TYPE_3D_LINE)
        {
            this.fRenderAnimated3DLine(ctx, t, anim_obj.mObjectIdx1, anim_obj.mObjectIdx2, interpolated_color);

            var line3D_1 = this.mObjects[anim_obj.mObjectIdx1];
            var line3D_2 = this.mObjects[anim_obj.mObjectIdx2];

            var z1 = this.mPoints3D[line3D_1.mPointIdx1].mEyeSpacePosition.z;
            var z2 = this.mPoints3D[line3D_1.mPointIdx2].mEyeSpacePosition.z;
            var z3 = this.mPoints3D[line3D_2.mPointIdx1].mEyeSpacePosition.z;
            var z4 = this.mPoints3D[line3D_2.mPointIdx2].mEyeSpacePosition.z;

            this.mObjects[obj_idx].mAverageDepth = (z1 + z2 + z3 + z4) * 0.25;
        }
    }
};

SamIllustration3DObj.prototype.fActivateDepth3DSorting = function(turn_on_sort)    // bool parameter
{
    this.mSortObjectsInDepth = turn_on_sort;
};

SamIllustration3DObj.prototype.fSortAllObjectsInDepth = function(ctx)
{
    var loop = this.mObjects.length;                    // faster to get "length" once only...
    for(var q=0; q < loop; q++)
    {
        var obj = this.mObjects[q];
        obj.mAverageDepth = 0.0;           // default, if nothing else gets computed
        if(obj.mIsAnimated)
        {
            this.fComputeDepthAnimatedObject(ctx, q);
        }
        else
        {
            // check if we are visible
            var visible = this.fIsVisible(obj.mVisibilityBooleans);
            // obj is NOT animated
            if(visible)
            {
                switch(obj.mObjectType)
                {
                    case SAM_OBJECT_TYPE_3D_LINE:
                        this.fComputeDepth3DLine(q);
                    break;
                    case SAM_OBJECT_TYPE_3D_POINT_CLOUD:
                    case SAM_OBJECT_TYPE_3D_POLYGON_DEPTH_CUE_LINES:
                    case SAM_OBJECT_TYPE_3D_POLYGON_DEPTH_CUE_LINES_BOOL:
                    case SAM_OBJECT_TYPE_3D_POLYGON:
                        this.fComputeDepth3DPolygon(q);
                    break;
                    case SAM_OBJECT_TYPE_3D_BLACK_PIXEL:
                    case SAM_OBJECT_TYPE_3D_SIMPLE_CIRCLE:
                    case SAM_OBJECT_TYPE_3D_CIRCLE:
                        this.fComputeDepth3DSimpleCircle(q);
                    break;
                    case SAM_OBJECT_TYPE_3D_TEXT:
                    break;
                    case SAM_OBJECT_TYPE_PIXEL_EQUATION:
                    break;
                    case SAM_OBJECT_TYPE_3D_PIXEL_EQUATION:
                    break;
                }
            }
        }
    }

    // sort objects in depth based on average depth per objects
    this.mObjects.sort(function(a,b) {return a.mAverageDepth - b.mAverageDepth;});
};

SamIllustration3DObj.prototype.fSortObjectsInDepth = function(ctx)
{
    var q, obj;
    var non_sorted = [];
    var depth_sorted = [];
    var original_index = [];
    var loop = this.mObjects.length;                    // faster to get "length" once only...
    var depth_sorted_index = 0;
    for(q=0; q < loop; q++)
    {
        obj = this.mObjects[q];
        if(obj.mSortThisInDepth == false)
        {
           non_sorted.push(obj);
        }
    	else
        {
           depth_sorted.push(obj);
           original_index[depth_sorted_index++] = q;
        }
    }

    loop = depth_sorted.length;                    // faster to get "length" once only...
    for(q=0; q < loop; q++)
    {
        obj = depth_sorted[q];
        obj.mAverageDepth = 0.0;           // default, if nothing else gets computed
        if(obj.mIsAnimated)
        {
            this.fComputeDepthAnimatedObject(ctx, original_index[q]);
        }
        else
        {
            // check if we are visible
            var visible = this.fIsVisible(obj.mVisibilityBooleans);
            // obj is NOT animated
            if(visible)
            {
                switch(obj.mObjectType)
                {
                    case SAM_OBJECT_TYPE_3D_LINE:
                        this.fComputeDepth3DLine(original_index[q]);
                    break;
                    case SAM_OBJECT_TYPE_3D_POLYGON:
                    case SAM_OBJECT_TYPE_3D_POLYGON_DEPTH_CUE_LINES:
                    case SAM_OBJECT_TYPE_3D_POLYGON_DEPTH_CUE_LINES_BOOL:
		            case SAM_OBJECT_TYPE_3D_POINT_CLOUD:
                        this.fComputeDepth3DPolygon(original_index[q]);
                    break;
                    case SAM_OBJECT_TYPE_3D_BLACK_PIXEL:
                    case SAM_OBJECT_TYPE_3D_SIMPLE_CIRCLE:
                    case SAM_OBJECT_TYPE_3D_CIRCLE:
                        this.fComputeDepth3DSimpleCircle(original_index[q]);
                    break;
                    case SAM_OBJECT_TYPE_3D_TEXT:
                    break;
                    case SAM_OBJECT_TYPE_PIXEL_EQUATION:
                    break;
                    case SAM_OBJECT_TYPE_3D_PIXEL_EQUATION:
                    break;
                }
            }
        }
    }

    // sort objects in depth based on average depth per objects
    depth_sorted.sort(function(a,b) {return a.mAverageDepth - b.mAverageDepth;});


    var loop_non_sorted = non_sorted.length;
    var dest_index = 0;
    for(q=0; q < loop_non_sorted; q++)
    {
    	this.mObjects[dest_index] = non_sorted[q];
        dest_index++;
    }   
    var loop_depth_sorted = depth_sorted.length;
    for(q=0; q < loop_depth_sorted; q++)
    {
	    this.mObjects[dest_index] = depth_sorted[q];
        dest_index++;
    }   
};

// render all the objects (lines, possibly with arrowheads, circles, etc) for this SamIllustration3DObj
SamIllustration3DObj.prototype.fRenderObjects = function(ctx)
{
    var center;
    var ctx_left;
    var ctx_right;
    
    // Find contexts for left and right image if the figure is an anaglyph one.
    if(this.mIsAnaglyph)
    {
    	ctx_left = this.mCanvasLeft.getContext("2d");
    	ctx_right = this.mCanvasRight.getContext("2d");
    }

    if(this.mSortObjectsInDepth)
        this.fSortObjectsInDepth(ctx);

    var loop = this.mObjects.length;                    // faster to get "length" once only...
    for(var q=0; q < loop; q++)
    {
        var obj = this.mObjects[q];
        // check if we are visible
        var visible = this.fIsVisible(obj.mVisibilityBooleans);

        if(obj.mIsAnimated)
        {
            this.fRenderAnimatedObject(ctx, obj);
        }
        else
        {
            // obj is NOT animated
            if(visible)
            {
                // which type of object do we have? render differently for different objects...
                switch(obj.mObjectType)
                {
                    case SAM_OBJECT_TYPE_2D_LINE:
                        var endpoints = this.fGet2DLineEndPoints(q);
                           samRenderLine(this.mParentCanvas, ctx, endpoints.x0, endpoints.y0, endpoints.x1, endpoints.y1, obj.mColor,
                            obj.mLineWidth, obj.mHasArrowHead, obj.mIsDashed, obj.mDashFill, obj.mDashSpace);
                    break;
                    case SAM_OBJECT_TYPE_CIRCLE_2D:
                        this.fRender2DCircle(ctx, obj);
                    break;
                    case SAM_OBJECT_TYPE_2D_POLYGON:
                        this.fRender2DPolygon(ctx, q);
                        break;
                    case SAM_OBJECT_TYPE_TEXT_2D:
                        this.fRenderTextArray(ctx, obj, this.fGet2DPoint(obj.mCenterIdx), this.fGet2DPoint(obj.mTextIdx), obj.mColor, false);
                    break;
                    case SAM_OBJECT_TYPE_SVG:
                        this.fRenderSVGequation(ctx, obj);
                    break;
                    case SAM_OBJECT_TYPE_ARC:
                        center = this.fGet2DPoint(obj.mCenterIdx);
                        var p1 = this.fGet2DPoint(obj.mPointIdx1);
                        var p2 = this.fGet2DPoint(obj.mPointIdx2);
                        samRenderArc(this.mParentCanvas, ctx, center.x, center.y, p1.x, p1.y, p2.x, p2.y, obj.mRadius, obj.mColor, obj.mLineWidth);
                    break;
                    case SAM_OBJECT_TYPE_IMAGE:
                        this.fRenderImage(ctx, q);
                    break;
                    case SAM_OBJECT_TYPE_TRANSFORMED_IMAGE:
                        this.fRenderTransformedImage(ctx, q);
                    break;
                    case SAM_OBJECT_LINEAR_COMBINATION_OF_IMAGES:
                        this.fRenderLinearCombinationOfImages(ctx, q);
                    break;
                    case SAM_OBJECT_TYPE_3D_LINE:
                        if(this.mIsAnaglyph)
                        {
                            this.fRender3DLineLeft(ctx_left, q);
                            this.fRender3DLineRight(ctx_right, q);
                        }
                        else
                        {
                            this.fRender3DLine(ctx, q);
                        }
                    break;
                    case SAM_OBJECT_TYPE_3D_POLYGON:
                        if(this.mIsAnaglyph)
                        {
                            this.fRender3DPolygon(ctx_left, q);
                            this.fRender3DPolygon(ctx_right, q);
                        }
                        else
                        {
                            this.fRender3DPolygon(ctx, q);
                        }
                    break;
                    case SAM_OBJECT_TYPE_3D_POINT_CLOUD:
                        if(this.mIsAnaglyph)
                        {
                            this.fRender3DPointCloud(ctx_left, q);
                            this.fRender3DPointCloud(ctx_right, q);
                        }
                        else
                        {
                            this.fRender3DPointCloud(ctx, q);
                        }
                    break;
                    case SAM_OBJECT_TYPE_3D_POLYGON_DEPTH_CUE_LINES:
                        if(this.mIsAnaglyph)
                        {
                            this.fRender3DPolygonWithDepthCueLinesLeft(ctx_left, q);
                            this.fRender3DPolygonWithDepthCueLinesRight(ctx_right, q);
                        }
                        else
                        {
                            this.fRender3DPolygonWithDepthCueLines(ctx, q);
                    }
                    break;
                    case SAM_OBJECT_TYPE_3D_POLYGON_DEPTH_CUE_LINES_BOOL:
                        this.fRender3DPolygonWithDepthCueLinesBool(ctx, q);
                    break;
                    case SAM_OBJECT_TYPE_3D_SIMPLE_CIRCLE:
                        if(this.mIsAnaglyph)
                        {
                            this.fRender3DSimpleCircleLeft(ctx_left, q);
                            this.fRender3DSimpleCircleRight(ctx_right, q);
                        }
                        else
                        {
                            this.fRender3DSimpleCircle(ctx, q);
                        }
                    break;
                    case SAM_OBJECT_TYPE_3D_BLACK_PIXEL:
                        this.fRender3DBlackPixel(ctx, q);
                    break;
                    case SAM_OBJECT_TYPE_3D_CIRCLE:
                        if(this.mIsAnaglyph)
                        {
                            this.fRender3DCircle(ctx_left, q);
                            this.fRender3DCircle(ctx_right, q);
                        }
                        else
                        {
                            this.fRender3DCircle(ctx, q);
                        }
                                break;
                    case SAM_OBJECT_TYPE_3D_TEXT:
                        this.fRenderTextArray(ctx, obj, this.fGet2DProjectedPoint(obj.mCenterIdx), this.fGet2DProjectedPoint(obj.mTextIdx), obj.mColor, false);
                    break;
                    case SAM_OBJECT_TYPE_PIXEL_EQUATION:
                        if(obj.mAlignmentType == SAM_EQUATION_ALIGN_TYPE_AT_VECTOR_END_POINT)
                        {
                            var endpoint2D   = this.fGet2DPoint(obj.mReferencePointIdx);
                            var startpoint2D = this.fGet2DPoint(obj.mWrtToTextIdx);
                            this.fRender2DEquationAtEndPoint(q, startpoint2D, endpoint2D);
                        }
                        else if(obj.mAlignmentType == SAM_EQUATION_ALIGN_TYPE_WRT_LINE || obj.mAlignmentType == SAM_EQUATION_ALIGN_TYPE_ANGLE)
                        {
                            this.fRender2DPixelEquationNoPop(q);
                        }
                        else this.fRender2DPixelEquation(q);
                    break;
                    case SAM_OBJECT_TYPE_3D_PIXEL_EQUATION:
                        this.fRender3DPixelEquation(q);
                    break;
                }
            }
            else        // NOT visible
            {
                switch(obj.mObjectType)
                {
                    case SAM_OBJECT_TYPE_PIXEL_EQUATION:
                    case SAM_OBJECT_TYPE_3D_PIXEL_EQUATION:
                        this.fMakePixelEquationInvisible(q);
                    break;
                }
            }
        }
    }
};

// the render callback for SamIllustration3DObj
SamIllustration3DObj.prototype.fRender = function()
{
    //console.log("   fRender().............");

    this.mFrameTimeCounter.fRegisterFrame();     // takes care of timing of the frame --> to display FPS
    var canvas = this.mParentCanvas;
    var ctx = canvas.getContext("2d");
    var samobj = canvas.mSamObj;

    // if this is an anaglyph, populate the following variables
    var ctx_left;
    var ctx_right;
    if(this.mIsAnaglyph)
    {
	    ctx_left = this.mCanvasLeft.getContext("2d");
	    ctx_right = this.mCanvasRight.getContext("2d");
	    this.fClearCanvasColor(this.mCanvasLeft, ctx_left, "rgb(240, 0, 0)");
	    this.fClearCanvasColor(this.mCanvasRight, ctx_right, "rgb(0, 240, 240)");
	    this.fClearCanvasColor(canvas, ctx, "rgb(0, 0, 0)");
    }
    else
    {
	    this.fClearCanvas(canvas, ctx);
    }

    this.fDrawCoordinateSystemFast(canvas, ctx);

    this.fPostRedisplay(false);             // we have (soon) rendered the frame, so mark it as rendered. this line must be before render calls

    if(gHasLoaded > 0)
    {
        ctx.font = gScaledFontSans;
        ctx.textAlign="left";
        ctx.textBaseline="top";
        ctx.fillStyle="rgb(128,128,128)";
        ctx.fillText("正在加载并生成数学公式……", 20, 20, canvas.width - 20);
        return;  // because the \latexequation's may not be ready, and MathJax does not like us to move them earlier.
    }

    this.fSetupCameraParameters();          // compute camera transforms first... Must be before fMoveCamera after adding the spinning thing
    this.fMoveCamera();

    // transform and project points, etc iff there is an this.mCamera... must be before fRenderObjects()
    if(this.mIsAnaglyph)
        this.fTransform3DAnaglyph();
    else
	    this.fTransform3D();

    this.fRenderObjects(ctx);               // render the list of lines, arrows, circles, etc
    this.fRenderInteractionPoints();

    if(this.mIsAnaglyph)
    {
        // Draw left image into the target canvas
        ctx.globalCompositeOperation="source-over";
        ctx.drawImage(this.mCanvasLeft, 0, 0);
        ctx.globalCompositeOperation="lighter";
        ctx.drawImage(this.mCanvasRight, 0, 0);
    }    

    samRenderAnimationStepCircles(canvas, ctx, samobj.mCurrentAnimationStep, samobj.mMaxAnimationLength);

    // it works on chrome now...
    //samRenderRoundedCanvasCorners(canvas, ctx);  // Chrome did not work with CSS solution: done with CSS now instead -- faster and more accurate.

    var doesHaveMovingCamera = this.mCameras.length==0 ? false : this.fGetCurrentCamera().mCameraRotationType != CAMERA_NO_MOVEMENT;

    samRenderFigureNumberAndCameraIcon(ctx, samobj.mFigureNumber, doesHaveMovingCamera, this);

    ////////////////////////////////////////////
    // debug write text
    ////////////////////////////////////////////
    if(0)
    {
        ctx.font="12pt Helvetica";
        ctx.textAlign="right";
        ctx.textBaseline="middle";
        ctx.fillStyle="rgb(64,64,200)";

        var mouseX = samobj.mMouseCoordX;
        var mouseY = samobj.mMouseCoordY;
        var mouseIsDown = samobj.mLeftMouseIsDown;
        var str = mouseX + ", " + mouseY;
        if (mouseIsDown) str = str + " down";
        if (!mouseIsDown) str = str + " up";
        // draw text at center, max length to fit on canvas
        ctx.fillText(str, canvas.width-10, 30, canvas.width - 10);

        str = "pt:" + samobj.mPressedOn2DPointIdx;
        ctx.fillText(str, canvas.width-10, 50, canvas.width - 10);

        //ctx.fillText(debug_current_event, canvas.width-10, 70, canvas.width - 10);
        ctx.fillText("fps: " + this.mFrameTimeCounter.fGetAverageFPS() , canvas.width-10, 90, canvas.width - 10);
        ctx.fillText("COUNTER: " + this.mDebugCounter , canvas.width-10, 110, canvas.width - 10);
        this.mDebugCounter++;
    }
    ////////////////////////////////////////////
    // end debug
    ////////////////////////////////////////////
};

SamIllustration3DObj.prototype.fHandleButtonClick = function(button_type_name)
{
    var samobj = this.mParentCanvas.mSamObj;
    var prev_anim_step = samobj.mCurrentAnimationStep;
    if(button_type_name == "backward")
    {
        //console.log("backward: <" + samobj.mCurrentAnimationStep + ",");
        samobj.mCurrentAnimationStep--;
        if(samobj.mCurrentAnimationStep < 0) samobj.mCurrentAnimationStep = 0;
        //console.log(samobj.mCurrentAnimationStep + ">");
    }
    else if(button_type_name == "reset")
    {
        //console.log("reset: <"+samobj.mCurrentAnimationStep + ",");
        samobj.mCurrentAnimationStep = 0;
        //console.log(samobj.mCurrentAnimationStep + ">");
        var simple2d = samobj.mSamIllustration3DObj;
        if(simple2d != null)
        {
            simple2d.fReset();
        }
    }
    else if(button_type_name == "forward")
    {
        //console.log("forward: <"+samobj.mCurrentAnimationStep + ",");
        samobj.mCurrentAnimationStep++;
        if(samobj.mCurrentAnimationStep >= samobj.mMaxAnimationLength)
        {
            samobj.mCurrentAnimationStep = samobj.mMaxAnimationLength - 1;
        }
        //console.log(samobj.mCurrentAnimationStep + ">");
    }
    else if(button_type_name == "toggle")
    {
        //console.log("forward: <"+samobj.mCurrentAnimationStep + ",");
	    if(samobj.mCurrentAnimationStep == 0)
	    {
            samobj.mCurrentAnimationStep = 1;
	    }
	    else
	    {
            samobj.mCurrentAnimationStep = 0;
	    }
        if(samobj.mCurrentAnimationStep >= samobj.mMaxAnimationLength)
        {
            samobj.mCurrentAnimationStep = samobj.mMaxAnimationLength - 1;
        }
        //console.log(samobj.mCurrentAnimationStep + ">");
    }

    // if the animation step has changed, then try to start the animations (if any)
    if(prev_anim_step != samobj.mCurrentAnimationStep)
    {
        // update the caption of our illustration
        samobj.fUpdateCaptionText();
        // kickstart the animations
        this.fStartAnimations();
    }
    //console.log("HandleButtonClick: requestAnim");
    this.fPostRedisplay(true);
    samSafeRequestAnimFrame(samBigRenderLoop);
};

function samBackwardButtonClicked(canvas_name)
{
    var canvas = document.getElementById(canvas_name);
    var simple3d = canvas.mSamObj.mSamIllustration3DObj;
    if(simple3d != null)
    {
        simple3d.fHandleButtonClick("backward");
    }
}

function samForwardButtonClicked(canvas_name)
{
    var canvas = document.getElementById(canvas_name);
    var simple3d = canvas.mSamObj.mSamIllustration3DObj;
    if(simple3d != null)
    {
        simple3d.fHandleButtonClick("forward");
    }
}

function samBackwardButtonClickedRotateLast(canvas_name)
{
    var canvas = document.getElementById(canvas_name);
    var simple3d = canvas.mSamObj.mSamIllustration3DObj;
    if(simple3d != null)
    {
        simple3d.fHandleButtonClick("backward");
    }

    var samobj = canvas.mSamObj;
    if(samobj != null)
    {
	    if(samobj.mCurrentAnimationStep == samobj.mMaxAnimationLength-1)
        {
            samobj.mIsRotating = 1;
        }
	    else
	    {
            samobj.mIsRotating = -1;
        }
    }
}

function samForwardButtonClickedRotateLast(canvas_name)
{
    var canvas = document.getElementById(canvas_name);
    var simple3d = canvas.mSamObj.mSamIllustration3DObj;
    if(simple3d != null)
    {
        simple3d.fHandleButtonClick("forward");
    }

    var samobj = canvas.mSamObj;
    if(samobj != null)
    {
	    if(samobj.mCurrentAnimationStep == samobj.mMaxAnimationLength-1)
        {
            samobj.mIsRotating = 1;
        }
	    else
	    {
            samobj.mIsRotating = -1;
        }
    }
}

// Toggles between the first and second position
function samToggleButtonClicked(canvas_name)
{
    var canvas = document.getElementById(canvas_name);
    var simple3d = canvas.mSamObj.mSamIllustration3DObj;
    if(simple3d != null)
    {
        simple3d.fHandleButtonClick("toggle");
    }
}

function samResetButtonClicked(canvas_name)
{
    console.log("reset");
    var canvas = document.getElementById(canvas_name);
    var simple3d = canvas.mSamObj.mSamIllustration3DObj;
    if(simple3d != null)
    {
        simple3d.fHandleButtonClick("reset");
        // stop rotating if rotating
        canvas.mSamObj.mIsRotating = -1;
    }
}

function samSliderEvent(html_input_element, slider_index, canvas_name)
{
    var value = html_input_element.value;
    //var id = html_input_element.id;
    //console.log("got slider event: " + value + "canvas: " + canvas_name);

    var canvas = document.getElementById(canvas_name);
    var simple3d = canvas.mSamObj.mSamIllustration3DObj;
    if(simple3d != null)
    {
        var idx = canvas.mSamObj.mSliderConnectedTo1DPointIdx[slider_index];
        simple3d.fSet1DValue(idx, parseFloat(value));
        simple3d.fPostRedisplay(true);
        samSafeRequestAnimFrame(samBigRenderLoop);
    }
}

function samKey(obj)
{
    return obj;         // this is magic, but good when you have a string (obj) and want to use it as a key to a map, e.g. mInputDictionary /TAM
}

function samInputEvent(html_input_element, string_id, canvas_name)
{
    //console.log("samInputEvent: <" + string_id + ">  canvas: " + canvas_name + " value: " + html_input_element.value);
    var value = html_input_element.value;
    var canvas = document.getElementById(canvas_name);
    var simple3d = canvas.mSamObj.mSamIllustration3DObj;
    if(simple3d != null)
    {
        var idx = simple3d.mInputDictionary[samKey(string_id)];
        //console.log("recreating idx: " + idx + "   (samKey = " + samKey(string_id) + " )");
        simple3d.fSet1DValue(idx, parseFloat(value));
        simple3d.fPostRedisplay(true);
        samSafeRequestAnimFrame(samBigRenderLoop);
    }
}
