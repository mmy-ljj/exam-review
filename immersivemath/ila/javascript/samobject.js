///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Str�m and Tomas Akenine-M�ller
///////////////////////////////////////////////////////////////////////////////////////////////
// Coding conventions:
// classes: SamClassName -- not the capital S -- WebStorm says it's convention to start with capital
// class functions: fFunctionName
// global functions: samFunctionName
// constants: SAM_CONSTANT_NAME
//
///////////////////////////////////////////////////////////////////////////////////////////////
// this file contains samObj which is our major class that we inject into the canvas,
// but this file also contains our global variable (a list of canvases that contain
// interactive illustrations), as well as a number of general functions (resizing canvases,
// for example, etc), and the samBigRenderLoop()
///////////////////////////////////////////////////////////////////////////////////////////////

// our only global variables... a list of all interactive figures on the current HTML page...
var gSamFigures = [];       // = new Array()
var gPointScale = 1.0;         // to handle low-res, medium-res, and really high-res displays in a nice manner, recomputed each frame
var gScaledFont = "12pt Times New Roman";
var gScaledFontSans = "12pt Helvetica";
var gScaledFontSizePt = 12;
var gWinWidth = -1;
var gWinHeight = -1;

// and a global initialization... requestAnimationFrame
// requestAnim shim layer by Paul Irish
window.requestAnimFrame = (function(){
    return  window.requestAnimationFrame   ||
        window.webkitRequestAnimationFrame ||
        window.mozRequestAnimationFrame    ||
        window.oRequestAnimationFrame      ||
        window.msRequestAnimationFrame     ||
        function(/* function */ callback, /* DOMElement */ element){
            window.setTimeout(callback, 1000 / 60);
        };
})();

///////////////////////////////////////////////////////////////////////////////////////////////
// samObj: our major class that we inject into the canvas class...
///////////////////////////////////////////////////////////////////////////////////////////////


// this is the constructor of the samObj object
function SamObj(canvas)
{
    this.mParentCanvas = canvas;             // point to the canvas
    this.mSamIllustration3DObj = null;
    this.mSamGame2DObj = null;

    // state about the mouse/touch
    this.mLeftMouseIsDown = 0;
    this.mRightMouseIsDown = 0;
    this.mMouseCoordX = 0;
    this.mMouseCoordY = 0;
    this.mPrevMouseCoordX = 0;
    this.mPrevMouseCoordY = 0;
    this.mPressedOn2DPointIdx = -1;
    this.mPressedOn3DPointIdx = -1;

    this.mNumCaptionSteps = 0;              // replaces mCaptionArray (instead add your captions with divs in html-file -- so that we can use LaTeX for math in captions)
    this.mMaxAnimationLength = 0;           // support simple on/off animation
    this.mCurrentAnimationStep = 0;         // support simple on/off animation

    this.mFigureNumber = "";                // if non-empty string, this number (e.g., 3.5) will be written in the top left corner of the interactive illustration

    this.mSliderConnectedTo1DPointIdx = [];  // to be initialized if a canvas is connected to a slider: and index will come from the initializer in .tex-file

    // This only for 3D-illustrations
    this.mIsRotating = -1;                  // tells if the 3D-figure is rotating or not
    this.mCameraIconX = 0;                  // x-position of the camera icon
    this.mCameraIconY = 0;                  // y-position of the camera icon
    this.mVideoIconX  = 0;
    this.mVideoIconY  = 0;
    this.mMiddleOfCanvasIsVisible = -1;     // This means the canvas is not fully visible.
    this.mIntroSpinTimer = new SamTimerObj(1000, 1, SAM_INTERPOLATION_SMOOTHSTEP);
}


// our assumption is that the caption div is found by taking the id of the canvas, and adding "_caption" to it
// and inside, there is a span with name of the canvas + "_caption_steps"
// and in there, there are divs with id "_caption_step" and then some number (does not matter which)
// we will display them in the order they have in the html-file.
SamObj.prototype.fUpdateCaptionText = function()
{
    var elem;
    var master_id = this.mParentCanvas.id + "_" + "master";
    elem = document.getElementById(master_id);
    if(elem)
    {
        elem.style.width=this.mParentCanvas.width + "px";
    }

    var caption_id = this.mParentCanvas.id + "_" +"caption";
    elem = document.getElementById(caption_id);
    if(elem)
    {
        var span_id = caption_id + "_steps";
        elem = document.getElementById(span_id);
        //console.log("test " + elem);
        if(elem)
        {
            this.mNumCaptionSteps = 0;
            var loop = elem.childNodes.length;
            var strlen = span_id.length-1;
            // start by counting the number of spans we have with id = "step" + number
            //console.log("before loop: " + loop);
            //console.log(" elem: " + elem.id);
            var q, child;
            for(q=0; q<loop; q++)
            {
                child = elem.childNodes[q];
                //console.log("child id: " + child.id + " span_id = " + span_id);
                if(child.id && child.id.slice(0,strlen) == span_id.slice(0,strlen))
                {
                    //console.log("  found span:" + child.id);
                    this.mNumCaptionSteps++;
                }
            }

            // make sure we do not step out of bounds on the available caption steps
            var cur_anim_step = this.mCurrentAnimationStep;
            if(cur_anim_step >= this.mNumCaptionSteps) cur_anim_step = this.mNumCaptionSteps - 1;

            // now loop through the the children again, and set visibility
            var idx = 0;
            for(q=0; q<loop; q++)
            {
                child = elem.childNodes[q];
                if(child.id && child.id.slice(0,strlen) == span_id.slice(0,strlen))
                {
                    if(idx == cur_anim_step)
                        child.style.display = '';           // make it appear
                    else
                        child.style.display = 'none';       // make it disappear
                    idx++;
                }
            }
        }
        //console.log("num steps in animation:" + this.mNumCaptionSteps);

/*      OLD CODE
        // we assume that there is an "inner" div containing the text that should be changed...
        // and it's called caption_id + "_text"
        var caption_str = caption_id + "_text";
        var inner_text = document.getElementById(caption_str);
        if(inner_text)
        {
            var idx;
            var cap_len = this.mParentCanvas.mSamObj.mCaptionArray.length;
            if(cap_len > 0)         // did the user add any captions? if yes, update, but otherwise, keep what we have, i.e., do nothing
            {
                var cur_anim_step = this.mCurrentAnimationStep;
                if(cur_anim_step >= cap_len) idx = cap_len - 1;
                else idx = cur_anim_step;
                // changing the .innerHTML changes the text in this case...
                inner_text.innerHTML = "<i>Step "+ (cur_anim_step + 1) + "</i>: " +
                    this.mParentCanvas.mSamObj.mCaptionArray[idx];
            }
        }
*/
    }
};

function samOnScrollAllCanvases() 
{
    var q;
    for(q=0; q<gSamFigures.length; q++)
    {
        // check what type of canvas we have, and call the corresponding check-visibility-function...
        var simple2D = gSamFigures[q].mSamObj.mSamIllustration3DObj;
        if(simple2D)
        {
	    // Reset the variables keeping track of whether the 3D figure is visible
            samCheckVisibility(gSamFigures[q].mSamObj);
        }
    }

}

function isVisible(domElement)
{
    var visible = domElement.offsetWidth > 0 && domElement.offsetHeight > 0;
    if(visible)
    {
        while(visible && domElement.tagName != 'BODY')
        {
            visible = visible && window.getComputedStyle(domElement, null).visibility != 'hidden';
            domElement = domElement.parentElement;
        }
    }
    return visible;
}

function samCheckVisibility(samobj)
{
    if(gHasLoaded > 0) return;
    var simple2D = samobj.mSamIllustration3DObj;

    var doesHaveMovingCamera = simple2D.mCameras.length==0 ? false : simple2D.fGetCurrentCamera().mCameraRotationType != CAMERA_NO_MOVEMENT;
    if(doesHaveMovingCamera && samobj.mIntroSpinAllowed != 0)
    {
    	var topOfCanvasY = samobj.mParentCanvas.getBoundingClientRect().top;
    	var bottomOfCanvasY = samobj.mParentCanvas.getBoundingClientRect().bottom;
        var middleOfCanvasY = (topOfCanvasY + bottomOfCanvasY)/2;
        var newMiddleOfCanvasIsVisible;
        if(middleOfCanvasY < 0 || middleOfCanvasY > samGetWindowHeight())
	        newMiddleOfCanvasIsVisible = -1;
	    else
	        newMiddleOfCanvasIsVisible = 1;



	    // Only change rotation status if visibility status changed.
	    // had to add "isVisible()" here because a whole div with text can be hidden (and can become visible when the user clicks on a section name), and
	    // hence, we must only start rotations for visible objects
        if(newMiddleOfCanvasIsVisible != samobj.mMiddleOfCanvasIsVisible && isVisible(simple2D.mParentCanvas))
	    {
	        if( newMiddleOfCanvasIsVisible == 1)
	        {
		        // It just became visible -- start intro spin.
                samobj.mIntroSpinTimer.fStart();
                var camera = simple2D.fGetCurrentCamera();
                camera.fMoveCamera(28*(3.1415/180),0);
                simple2D.fPostRedisplay(true);
                samSafeRequestAnimFrame(samBigRenderLoop);
                // Make sure to not also do the rotation
                samobj.mIsRotating = -1;
    	    }
            else
            {
                // It just became invisible -- we could stop intro spin.
                // However, it just lasts 1 second so it is not very likely
                // that the user scrolls both in and out in this time,
                // and we would only burn a little more battery if (s)he did.

                // The rotation, however, goes on forever. When it is not
                // visible we should not rotate it.
                samobj.mIsRotating = -1;
                simple2D.fPostRedisplay(false);

            }
            // Update visibility
            samobj.mMiddleOfCanvasIsVisible = newMiddleOfCanvasIsVisible;
    	}
    }
}


// a function that resizes all our canvases due to some event (resizing browser, for example)
function samResizeAllCanvases(check_visibility)
{
    for(var q=0; q<gSamFigures.length; q++)
    {
        // check what type of canvas we have, and call the corresponding ResizeCanvas-function...
        var simple2D = gSamFigures[q].mSamObj.mSamIllustration3DObj;
        var game2D = gSamFigures[q].mSamObj.mSamGame2DObj;
        if(simple2D)
        {
            simple2D.fResizeCanvas();
            simple2D.fPostRedisplay(true);  // make sure everything gets redrawn as well
	        // Also reset the variables keeping track of whether the 3D figure is visible
            if(check_visibility) samCheckVisibility(gSamFigures[q].mSamObj);
        }
        else if(game2D)
        {
            game2D.fResizeCanvas();
            game2D.fPostRedisplay(true);    // make sure everything gets redrawn as well
        }
        gSamFigures[q].mSamObj.fUpdateCaptionText();
    }
    samBigRenderLoop();
}

var gAlreadyRequestedAnAnimFrame = false;
// the following function is the ONLY one that should be used when requesting a new frame to be rendered
function samSafeRequestAnimFrame(func)
{
    //console.log("  =============> samSafeRequestAnimFrame()");
    if(gAlreadyRequestedAnAnimFrame) return;
    requestAnimFrame(func);
    gAlreadyRequestedAnAnimFrame = true;
}


function samGetWindowWidth()
{
    return gWinWidth;
}

function samGetWindowHeight()
{
    return gWinHeight;
}


function computeScaledSizes()
{
    // precompute win width/height: this is needed to handle tablets + phones
    gWinWidth = window.innerWidth;      // could it be that the simplest method is the correct way of doing it? This did not work a year ago
    gWinHeight = window.innerHeight;
/*
    if (navigator.userAgent.match(/Macintosh|Linux|Windows/i))  // note: without gScaleFactor
    {
        gWinWidth  = window.innerWidth;
        gWinHeight = window.innerHeight;
    }
    else
    {
        gWinWidth  = screen.width;
        gWinHeight = screen.height;
    }
    */
    /*
    if(window.innerWidth > 0)
    {
        gWinWidth = window.innerWidth;
        gWinHeight = window.innerHeight;
    }
    else
    {
        gWinWidth = screen.width;
        gWinHeight = screen.height;
    }
    */

    var winWidth = samGetWindowWidth();
    //console.log("width = " + winWidth);
    // point scale is used for line widths for arcs, lines, etc
    gPointScale = Math.max(1.0, winWidth / 800.0);         // will be used to scale all lines, arrows, etc
    gPointScale = (gPointScale - 1.0)*0.5 + 1.0;                    // make it grow at half the speed -- looks better

    // compute scaled text
    // We determine that only from the width of the browser window.
    // The biggest size is 24 points for 2560 pixels.
    // The smallest size is 8 points for 480 pixels.
    var pointsize = (winWidth / 1280.0) * 12.0;
    if(pointsize < 6) pointsize = 6;
    //else if(pointsize > 24) pointsize = 24;       // commented this out, since we should scale above 2560 res. 4k and 5k is here!
    pointsize = Math.round(pointsize);
    //console.log("point size = " + pointsize*gScaleFactor);
    gScaledFont = pointsize*gScaleFactor + "pt Times New Roman";
    gScaledFontSans = pointsize*gScaleFactor + "pt Helvetica";
    gScaledFontSizePt = pointsize*gScaleFactor;

//    console.log("UserAgent: <" + navigator.userAgent + ">\n  innerSize="+ window.innerWidth + " x " + window.innerHeight + "  screenSize=" + screen.width + " x " + screen.height + " scaleFactor=" + gScaleFactor );
}

// the big render loop to handle requestAnimFrame (i.e., continuous animation)
function samBigRenderLoop()
{
    //console.log("==> samBigRenderLoop(): w=" + samGetWindowWidth() + " h=" + samGetWindowHeight() + " scaleFactor=" + gScaleFactor);
    //console.log("innerW=" + window.innerWidth + " screenWidth=" + screen.width);

    computeScaledSizes();
    gAlreadyRequestedAnAnimFrame = false;
    var postRedisplay = false;
    //if(gHasLoaded > 0 ) return;


    var loop = gSamFigures.length;

    for(var q=0; q < loop; q++)
    {
        var simple3D = gSamFigures[q].mSamObj.mSamIllustration3DObj;
        var game2D   = gSamFigures[q].mSamObj.mSamGame2DObj;
        if(simple3D)
        {
            if(simple3D.mParentCanvas.mPostRedisplay)
            {
                simple3D.fRender();
                if(simple3D.mParentCanvas.mPostRedisplay) postRedisplay = true;    // must test mPostRedisplay again here, because fRender() may update it
            }
        }
        else if(game2D)
        {

            if(game2D.mParentCanvas.mPostRedisplay)
            {
                //console.log("==> game2D render samBigRenderLoop()")
                game2D.fRender();
                if(game2D.mParentCanvas.mPostRedisplay) postRedisplay = true;       // must test mPostRedisplay again here, because fRender() may update it
            }
        }
    }
    if(postRedisplay)        // has someone requested another re-render of the frame?
    {
        samSafeRequestAnimFrame(samBigRenderLoop);
    }
}
