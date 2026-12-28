///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Ström and Tomas Akenine-Möller
///////////////////////////////////////////////////////////////////////////////////////////////
// SamTextWindowObj
// - A helper class for drawin semi-transparent rectangles with wrapped text in them
// - They also have timers for smooth in and smooth out
// - the height of the window is adjusted so that the text fits in, and not extra space below
///////////////////////////////////////////////////////////////////////////////////////////////

const SAM_TEXT_WINDOW_BEFORE     = 0;       // before the window appears
const SAM_TEXT_WINDOW_SMOOTH_IN  = 1;       // a smooth in period where transparency decreases during 500 ms
const SAM_TEXT_WINDOW_MIDDLE     = 2;       // the full window is shown (does not require PostRedisplay)
const SAM_TEXT_WINDOW_SMOOTH_OUT = 3;       // a smooth out period where transparency increases during 500 ms
const SAM_TEXT_WINDOW_AFTER      = 4;       // after the window has become fully transparent

// this is the constructor of the samTextWindowObj object
function SamTextWindowObj()
{
    this.mSmoothTimer = new SamTimerObj(1000, 1, SAM_INTERPOLATION_SMOOTHSTEP);
    this.mTitleFont = "";
    this.mTitleText = "";
    this.mMainFont  = "";
    this.mMainText  = "";
    this.mTextColorR = 0;
    this.mTextColorG = 0;
    this.mTextColorB = 0;
    this.mTextColorA = 0;
    this.mStartXPercentage = 0.1;
    this.mStartYPercentage = 0.1;
    this.mWidthPercentage  = 0.8;
    this.mHeightPercentage = 0.8;
    this.mState = SAM_TEXT_WINDOW_BEFORE;
    this.mLineColorR = 0;
    this.mLineColorG = 0;
    this.mLineColorB = 0;
    this.mLineColorA = 1;
    this.mBackgroundColorR = 200;
    this.mBackgroundColorG = 100;
    this.mBackgroundColorB = 0;
    this.mBackgroundColorA = 1;
}

SamTextWindowObj.prototype.fSetUp = function(startXPercentage, startYPercentage, widthPercentage, heightPercentage,
                                   background_R, background_G, background_B, background_A,
                                   line_R, line_G, line_B, line_A)
{
    this.mStartXPercentage = startXPercentage;
    this.mStartYPercentage = startYPercentage;
    this.mWidthPercentage  = widthPercentage;
    this.mHeightPercentage = heightPercentage;
    this.mBackgroundColorR = background_R;
    this.mBackgroundColorG = background_G;
    this.mBackgroundColorB = background_B;
    this.mBackgroundColorA = background_A;
    this.mLineColorR = line_R;
    this.mLineColorG = line_G;
    this.mLineColorB = line_B;
    this.mLineColorA = line_A;
};


SamTextWindowObj.prototype.fSetText = function(titlefont, titletext, mainfont, maintext, textcolor_R, textcolor_G, textcolor_B, textcolor_A)
{
    this.mTitleFont = titlefont;
    this.mTitleText = titletext;
    this.mMainFont  = mainfont;
    this.mMainText  = maintext;
    this.mTextColorR = textcolor_R;
    this.mTextColorG = textcolor_G;
    this.mTextColorB = textcolor_B;
    this.mTextColorA = textcolor_A;
};

SamTextWindowObj.prototype.fStartSmoothIn = function()
{
    this.mState = SAM_TEXT_WINDOW_SMOOTH_IN;
    this.mSmoothTimer.fStart();
};

SamTextWindowObj.prototype.fStartSmoothOut = function()
{
    this.mState = SAM_TEXT_WINDOW_SMOOTH_OUT;
    this.mSmoothTimer.fStart();
};

SamTextWindowObj.prototype.fReset = function()
{
    this.mState = SAM_TEXT_WINDOW_BEFORE;
};

SamTextWindowObj.prototype.fGetState = function()
{
    return this.mState;
};

// function returns a data structure with a boolean (needsPostRediplay) which indicates whether the caller should
// call fPostRedisplay(), and the data structure also contains "visible", and the box coordinates of the window
SamTextWindowObj.prototype.fRender = function(canvas, ctx)
{
    var needsPostRedisplay =  false;
    if(this.mState == SAM_TEXT_WINDOW_BEFORE || this.mState == SAM_TEXT_WINDOW_AFTER)
    {
        return {needsPostRedisplay: needsPostRedisplay, visible: false, sx:0.0, sy:0.0, ex:0.0, ey:0.0};
    }

    var globalalpha = 1.0;
    if(this.mState == SAM_TEXT_WINDOW_SMOOTH_IN)
    {
        globalalpha = this.mSmoothTimer.fGetInterpolatedTime();
        if(this.mSmoothTimer.fIsDone())
        {
            globalalpha = 1.0;
            this.mState = SAM_TEXT_WINDOW_MIDDLE;
        }
        else
        {
            needsPostRedisplay = true;
        }
    }
    else if(this.mState == SAM_TEXT_WINDOW_SMOOTH_OUT)
    {
        globalalpha = 1.0 - this.mSmoothTimer.fGetInterpolatedTime();
        if(this.mSmoothTimer.fIsDone())
        {
            globalalpha = 0.0;
            this.mState = SAM_TEXT_WINDOW_AFTER;
        }
        else
        {
            needsPostRedisplay = true;
        }
    }
    var linecolor = "rgba(" + this.mLineColorR + "," + this.mLineColorG + "," + this.mLineColorB + "," + this.mLineColorA*globalalpha + ")";
    var textcolor = "rgba(" + this.mTextColorR + "," + this.mTextColorG + "," + this.mTextColorB + "," + this.mTextColorA*globalalpha + ")";
    var bgcolor   = "rgba(" + this.mBackgroundColorR + "," + this.mBackgroundColorG + "," +
                          this.mBackgroundColorB + "," + this.mBackgroundColorA*globalalpha + ")";

    var box = SamRenderTextBoxTMP(canvas, ctx, this.mStartXPercentage, this.mStartYPercentage,
                                  this.mWidthPercentage, this.mHeightPercentage,
                                  this.mTitleText, this.mTitleFont, this.mMainText, this.mMainFont, textcolor, linecolor, bgcolor);

    return {needsPostRedisplay: needsPostRedisplay, visible: true, sx:box.sx, sy:box.sy, ex:box.ex, ey:box.ey};
};

