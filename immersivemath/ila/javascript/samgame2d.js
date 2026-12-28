///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Str�m and Tomas Akenine-M�ller
///////////////////////////////////////////////////////////////////////////////////////////////
// the SamGame2DObj
// - A class for doing all the graphics via the user, e.g., implement a game, or a ray tracer
// - The idea is to create a "new SamGame2DObj", and then implement several "virtual" functions
// - yourself. These functions include fRender and fResizeCanvas
///////////////////////////////////////////////////////////////////////////////////////////////

const SAM_CLICK_TOUCH_DOWN = 0;
const SAM_CLICK_TOUCH_UP   = 1;

// "constructor" for SamGame2DObj
function SamGame2DObj(canvas)
{
    this.mParentCanvas = canvas;
    this.fPostRedisplay(true);                  // means we should render on first frame
    //==============================================================================================
    // the following are functions that the user of SamGame2DObj MUST implement herself (!) :
    //==============================================================================================
    this.fRender = null;                            // the render function -- this will be automatically called
    this.fResizeCanvas = null;                      // resize canvas
    this.mClickTouch = SAM_CLICK_TOUCH_UP;
    this.mClickedTouchedAndReleased = false;
    // TODO: need event listener functions, button clicks etc
}


// fPostRedisplay(): set the mPostRedisplay to "request" -- used when you want to request a rendering of the canvas
// args: request is a boolean
SamGame2DObj.prototype.fPostRedisplay = function(request)
{
    this.mParentCanvas.mPostRedisplay = request;
};
