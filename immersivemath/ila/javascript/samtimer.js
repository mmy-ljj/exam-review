////////////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Ström and Tomas Akenine-Möller
////////////////////////////////////////////////////////////////////////////////////////////////////
// samTimer: our own timer class to help with timing and interpolation
// samFPSCounter: our own class for averaging time per frame easily, and return MS per frame or FPS
////////////////////////////////////////////////////////////////////////////////////////////////////

// constants for different types of interpolation
const SAM_INTERPOLATION_LINEAR = 0;
const SAM_INTERPOLATION_SMOOTHSTEP = 1;

// constructor
function SamTimerObj(milli_seconds_per_anim, num_repeats, interpolation_type)
{
    //console.log("samTimerObj CTOR");
    this.mMilliSecondsPerAnimation = milli_seconds_per_anim;
    this.mNumRepeats = num_repeats;
    this.mInterpolationType = interpolation_type;
    this.mIsRunning = false;
    this.mIsDone    = false;
    this.mStartTimeMS = 0;                            // will be initialized later
}

// kickstart the timer...
SamTimerObj.prototype.fStart = function()
{
    this.mIsRunning = true;
    this.mIsDone    = false;
    this.mStartTimeMS = new Date().getTime();       // in milliseconds (MS)
//  console.log("timer.fStart: " + (this.mIsRunning ? "true" : "false"));
};

// returns number of milliseconds since we started the timer
// this function will probably NOT be used a lot... look instead at fGetInterpolatedTime() below
SamTimerObj.prototype.fGetTimeFromStartMS = function()
{
//    console.log("timer.fGetTime: " + (this.mIsRunning ? "true" : "false"));
    if(this.mIsRunning == false) return 0;
    else
    {
        var now = new Date().getTime();                 // in milliseconds
        //console.log("yeah");
        return now - this.mStartTimeMS;
    }
};

// check if timer has reached the end of the timer interval, which is num_repeats * milliseconds_per_anim
SamTimerObj.prototype.fIsDone = function()
{
    var now = new Date().getTime();                 // in milliseconds

    if(!this.mIsRunning) return true;               // if timer is not running, we are done

    if(this.mNumRepeats < 0) return false;          // if mNumRepeats is negative, then we will loop forever...

    if(now - this.mStartTimeMS >= this.mNumRepeats * this.mMilliSecondsPerAnimation)
    {
        this.mIsRunning = false;
        this.mIsDone = true;
        return true;
    }
    return false;
};

// returns a number between 0.0 and 1.0 and takes into account the interpolation type...
SamTimerObj.prototype.fGetInterpolatedTime = function()
{
    if(this.mIsDone) return 1.0;                    // if animation has reached the end, return 1.0
    if(!this.mIsRunning) return 0.0;                // timer is not running, so return 0.0

    var now = new Date().getTime();                 // in milliseconds
    var elapsed_time = now - this.mStartTimeMS;

    if(this.mNumRepeats>0)                          // negative mNumRepeats means we loop forever...
    {
        // if we have reached the end of the animation, return 1.0 as interpolated time
        if( elapsed_time >= this.mNumRepeats * this.mMilliSecondsPerAnimation)
        {
            this.mIsRunning = false;
            this.mIsDone    = true;
            return 1.0;
        }
    }

    // compute linear time between 0.0 to 1.0
    var time_0_to_1 = (elapsed_time % this.mMilliSecondsPerAnimation) / this.mMilliSecondsPerAnimation;

    switch(this.mInterpolationType)
    {
        case SAM_INTERPOLATION_LINEAR:
            return time_0_to_1;
        break;
        case SAM_INTERPOLATION_SMOOTHSTEP:
            var sqr_time = time_0_to_1 * time_0_to_1;
            return 3 * sqr_time - 2 * sqr_time * time_0_to_1;   // smoothstep: 3*t^2 - 2*t^3
        break;
    }
    console.log("Err: samTimerObj.fGetInterpolatedTime() did not have correct interpolation type...");
    return 0.0;
};


// simple class to keep track of average milliseconds per frame (which is then converted to FPS)
// work flow:
// create a SamFPSCounter
// fRestart
// on every frame (in the beginning, for example, call: fRegisterFrame()
// call fGetAverageMS() or fGetAverageFPS()
function SamFPSCounter()
{
    this.mNumValues = 10;
    this.mCurrentIndex = 0;
    this.mFPSValues = [];
    this.fRestart();
}

SamFPSCounter.prototype.fRestart = function()
{
    for(var q=0; q<this.mNumValues; q++)
    {
        this.mFPSValues[q] = 0.0;
    }
    this.mPrevTime = Date.now();
    this.mCurrentTime = Date.now();
};

// call this function once per frame
SamFPSCounter.prototype.fRegisterFrame = function()
{
    this.mCurrentTime = Date.now();
    var delta = this.mCurrentTime - this.mPrevTime;
    this.mPrevTime = this.mCurrentTime;
    this.fAddMSPerFrame(delta);
    return delta;
};

SamFPSCounter.prototype.fAddMSPerFrame = function(ms_per_frame)
{
    if(ms_per_frame > 1000.0) ms_per_frame = 1000.0;        // limit to 1 second per frame (because sometimes the animation does not move forward...)
    this.mFPSValues[this.mCurrentIndex] = ms_per_frame;
    this.mCurrentIndex++;
    if(this.mCurrentIndex >= this.mNumValues) this.mCurrentIndex = 0;
};

SamFPSCounter.prototype.fGetAverageMS = function()
{
    var avg_ms = 0;
    for(var q=0; q<this.mNumValues; q++)
    {
        avg_ms += this.mFPSValues[q];
    }
    return avg_ms / this.mNumValues;
};

SamFPSCounter.prototype.fGetAverageFPS = function()
{
    var avg_ms = this.fGetAverageMS();
    return Math.round(1000.0 / avg_ms);         // no decimals
};
