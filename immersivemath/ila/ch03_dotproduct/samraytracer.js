///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Ström and Tomas Akenine-Möller
///////////////////////////////////////////////////////////////////////////////////////////////
// the entire ray tracer for Chapter 3 (Dot Product) is here
///////////////////////////////////////////////////////////////////////////////////////////////

const RAYTRACER_WELCOME = 0;
const RAYTRACER_RENDER  = 1;
const RAYTRACER_PAUSE   = 2;
const RAYTRACER_DONE    = 3;

const RAYTRACER_GEOM_SPHERE = 0;

function SamGeometricObject(ambient, diffuse, specular, spec_exponent, index_of_refraction)
{
    this.mAmbient = {};
    this.mDiffuse = {};
    this.mSpecular = {};
    this.mAmbient.r = ambient.x;
    this.mAmbient.g = ambient.y;
    this.mAmbient.b = ambient.z;
    this.mDiffuse.r = diffuse.x;
    this.mDiffuse.g = diffuse.y;
    this.mDiffuse.b = diffuse.z;
    this.mSpecular.r = specular.x;
    this.mSpecular.g = specular.y;
    this.mSpecular.b = specular.z;
    this.mSpecExponent = spec_exponent;
    this.mIndexOfRefraction = index_of_refraction;
}

function RaytracerMouseClick(e)
{
    if (!e) e = event;
    e.preventDefault();
//    console.log("type: " + e.type);
    var canvas = document.getElementById("raytracer_canvas");        // safest way to get the canvas
    var raytracer = canvas.mSamObj.mSamGame2DObj;
    //console.log("Raytracer mouse click");
    if(raytracer)
    {
        var samobj = canvas.mSamObj;
        samobj.mMouseCoordX = e.pageX - canvas.offsetLeft;
        samobj.mMouseCoordY = e.pageY - canvas.offsetTop;
        samobj.mPrevMouseCoordX = samobj.mMouseCoordX;
        samobj.mPrevMouseCoordY = samobj.mMouseCoordY;
        switch(e.type)
        {
            case "mousedown":
                raytracer.fRegisterMouseTouch(SAM_CLICK_TOUCH_DOWN);
                break;
            case "mouseup":
                raytracer.fRegisterMouseTouch(SAM_CLICK_TOUCH_UP);
                break;
        }
    }
}

function RaytracerMouseXY(e)
{
    if(!e) e = event;
    var canvas = document.getElementById("raytracer_canvas");        // safest way to get the canvas
    var samobj = canvas.mSamObj;
    samobj.mPrevMouseCoordX = samobj.mMouseCoordX;
    samobj.mPrevMouseCoordY = samobj.mMouseCoordY;
    samobj.mMouseCoordX = e.pageX - canvas.offsetLeft;
    samobj.mMouseCoordY = e.pageY - canvas.offsetTop;
}


function RaytracerTouchDown(e)
{
//    debug_current_event = "Event: touch down";
    if (!e) e = event;
    var canvas = e.currentTarget;
    canvas.mSamObj.mLeftMouseIsDown = 1;
    canvas.mSamObj.mMouseCoordX = e.targetTouches[0].pageX - canvas.offsetLeft;
    canvas.mSamObj.mMouseCoordY = e.targetTouches[0].pageY - canvas.offsetTop;
    canvas.mSamObj.mPrevMouseCoordX = canvas.mSamObj.mMouseCoordX;
    canvas.mSamObj.mPrevMouseCoordY = canvas.mSamObj.mMouseCoordY;
    var raytracer = canvas.mSamObj.mSamGame2DObj;
    raytracer.fRegisterMouseTouch(SAM_CLICK_TOUCH_DOWN);
}

function RaytracerTouchXY(e)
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

function RaytracerTouchUp(e)
{
//    debug_current_event = "Event: touch up";
    if (!e) e = event;
    var canvas = e.currentTarget;
    canvas.mSamObj.mLeftMouseIsDown = 0;
    canvas.mSamObj.mPrevMouseCoordX = canvas.mSamObj.mMouseCoordX;
    canvas.mSamObj.mPrevMouseCoordY = canvas.mSamObj.mMouseCoordY;
    var raytracer = canvas.mSamObj.mSamGame2DObj;
    raytracer.fRegisterMouseTouch(SAM_CLICK_TOUCH_UP);
}


function fCH3_InitRayTracerCanvas()
{
    //console.log("fCH3_InitRayTracerCanvas()\n");
    var canvas;
    var raytracer;
    canvas = document.getElementById("raytracer_canvas");
    gSamFigures.push(canvas);

    canvas.mSamObj = new SamObj(canvas);

    raytracer = new SamGame2DObj(canvas);
    canvas.mSamObj.mSamGame2DObj = raytracer;

    canvas.addEventListener("mousedown",   RaytracerMouseClick, false);
    canvas.addEventListener("mouseup",     RaytracerMouseClick, false);
    canvas.addEventListener("mousemove",   RaytracerMouseXY,    false);
    canvas.addEventListener("touchstart",  RaytracerTouchDown,  false);
    canvas.addEventListener("touchmove",   RaytracerTouchXY,    true);
    canvas.addEventListener("touchend",    RaytracerTouchUp,    false);
    canvas.addEventListener("touchcancel", RaytracerTouchUp,    false);

    // the rest of the init code is at the end of this file


    // next follows function initializations...
    // (these functions are not called now, but rather just initialized, so we can call them later on)
    //==============================================================================================
    // fRender() is a "virtual" function from SamGame2DObj -- the user must implement this one
    //==============================================================================================
    var counter = 0;
    var tmp=0;
    raytracer.fRender = function()
    {
        this.mFrameTimeCounter.fRegisterFrame();     // takes case of timing of the frame --> to display FPS
        var canvas = this.mParentCanvas;
        var ctx = canvas.getContext("2d");
        var idx;
        //console.log("fRender("+tmp +")" + "  booleans 1st:" + this.mFirstPassDone + " 2nd: " + this.mSecondPassDone); tmp++;
        //console.log("  mouse: " + canvas.mSamObj.mMouseCoordX + ", " + canvas.mSamObj.mMouseCoordY + " prev=(" + canvas.mSamObj.mPrevMouseCoordX + ", " + canvas.mSamObj.mPrevMouseCoordY + ")");
        // fRender was probably called because we got a PostRedisplay, so set it to false
        this.fPostRedisplay(false);    // must be done before render calls, because, they may ask for a PostRedisplay

        if(!this.mWaitingForUserToClickStart)
        {
            this.fMoveCamera(canvas);
            if(!this.mFirstPassDone)
            {
                if(!this.fTracingDone())
                {
                    this.mTimer.fStart();
                    var done = false;
                    while(!done)
                    {
                        var dir = this.mCamera.fGetRayDirection(this.mCurrentPixelX, this.mCurrentPixelY);
                        var color = this.fTraceRay(this.mCamera.mPosition, dir, 1);
                        idx = 4*(this.mCurrentPixelX + this.mCurrentPixelY*canvas.width);
                        this.mImage.data[idx++] = Math.min(255, Math.round(255*color.r));
                        this.mImage.data[idx++] = Math.min(255, Math.round(255*color.g));
                        this.mImage.data[idx++] = Math.min(255, Math.round(255*color.b));
                        this.mImage.data[idx++] = 255;          // alpha
                        if(!this.fMoveToNextPixelAdaptive())
                        {
                            done = true;
                            this.mFirstPassDone = true;
                            this.mSecondPassDone = false;
                            this.mTileSize = 1;
                            this.mCurrentTileSize = 1;
                            this.mCurrentPixelX = 0;
                            this.mCurrentPixelY = 0;
                        }

                        if(this.mTimer.fGetTimeFromStartMS() >= this.mTracingTimeMilliseconds) done = true;
                    }
                    this.fPostRedisplay(true);
                    samSafeRequestAnimFrame(samBigRenderLoop);
                }
                else
                {
                    this.mFirstPassDone = true;
                    this.mSecondPassDone = false;
                    this.mTileSize = 1;
                    this.mCurrentTileSize = 1;          // no adaptivity in the second pass...
                    this.mCurrentPixelX = 0;
                    this.mCurrentPixelY = 0;
                }
            }
            else if(!this.mSecondPassDone)      // this is the anti-aliasing pass!
            {
                if(!this.fTracingDone())
                {
                    this.mTimer.fStart();
                    done = false;
                    var delta = 1.0/this.mSubPixelSide;
                    var delta2 = delta*delta;
                    while(!done)
                    {
                        var sum_color = {}; sum_color.r = sum_color.g = sum_color.b = 0;
                        for(var y=0; y<this.mSubPixelSide; y++)
                        {
                            for(var x=0; x<this.mSubPixelSide; x++)
                            {
                                var pixelX = this.mCurrentPixelX - 0.5 + x*delta + delta * Math.random();
                                var pixelY = this.mCurrentPixelY - 0.5 + y*delta + delta * Math.random();
                                dir = this.mCamera.fGetRayDirection(pixelX, pixelY);
                                color = this.fTraceRay(this.mCamera.mPosition, dir, 1);
                                sum_color.r += color.r; sum_color.g += color.g; sum_color.b += color.b;

                            }
                        }
                        idx = 4*(this.mCurrentPixelX + this.mCurrentPixelY*canvas.width);
                        this.mImage.data[idx++] = Math.min(255, Math.round(255 * sum_color.r * delta2));
                        this.mImage.data[idx++] = Math.min(255, Math.round(255 * sum_color.g * delta2));
                        this.mImage.data[idx++] = Math.min(255, Math.round(255 * sum_color.b * delta2));
                        this.mImage.data[idx++] = 255;          // alpha

                        if(!this.fMoveToNextPixelAdaptive())
                        {
                            done = true;
                            this.mSecondPassDone = true;
                        }
                        if(this.mTimer.fGetTimeFromStartMS() >= this.mTracingTimeMilliseconds) done = true;
                        //console.log("second pass took: " + (this.mTimer.fGetTimeFromStartMS()));

                    }
                    // show where the rendering is happening by draw one pixel white...
                    idx = 4*(this.mCurrentPixelX + this.mCurrentPixelY*canvas.width);
                    this.mImage.data[idx++] = 255;
                    this.mImage.data[idx++] = 255;
                    this.mImage.data[idx++] = 255;
                    this.mImage.data[idx] = 255;          // alpha

                    this.fPostRedisplay(true);
                    samSafeRequestAnimFrame(samBigRenderLoop);
                }
                else
                {
                    this.mFirstPassDone = true;
                    this.mSecondPassDone = true;
                }
            }
        }
        ctx.putImageData(this.mImage, 0, 0);
        if(1)
        {
            counter++;
            ctx.font="12pt Helvetica";
            ctx.textAlign="left";
            ctx.textBaseline="bottom";
            ctx.fillStyle="rgb(200,200,150)";
            //ctx.fillText("fps:" + this.mFrameTimeCounter.fGetAverageFPS(), 20, 20);
            if(this.mWaitingForUserToClickStart) ctx.fillText("等待单击或点按“开始”……", 10, canvas.height-10);
            else if(!this.mFirstPassDone) ctx.fillText("正在进行粗略渲染", 10, canvas.height-10);
            else if(!this.mSecondPassDone)
            {
                var str;
                var modcounter = counter % 4;
                switch(modcounter)
                {
                    case 0: str = "正在进行精细渲染";      break;
                    case 1: str = "正在进行精细渲染。";    break;
                    case 2: str = "正在进行精细渲染。。";  break;
                    case 3: str = "正在进行精细渲染。。。"; break;
                }
                ctx.fillText(str, 10, canvas.height-10);
            }
            else ctx.fillText("图像已完成。", 10, canvas.height-10);
        }
    };

    raytracer.fRenderOLD = function()
    {
        this.mFrameTimeCounter.fRegisterFrame();     // takes case of timing of the frame --> to display FPS
        var canvas = this.mParentCanvas;
        var ctx = canvas.getContext("2d");
        var idx;

        // fRender was probably called because we got a PostRedisplay, so set it to false
        this.fPostRedisplay(false);    // must be done before render calls, because, they may ask for a PostRedisplay
        if(!this.fTracingDone())
        {
            this.mTimer.fStart();

            var done = false;
            while(!done)
            {
                counter++;
                var dir = this.mCamera.fGetRayDirection(this.mCurrentPixelX, this.mCurrentPixelY);
                var color = this.fTraceRay(this.mCamera.mPosition, dir, 1);
                idx = 4*(this.mCurrentPixelX + this.mCurrentPixelY*canvas.width);
                this.mImage.data[idx++] = Math.min(255, Math.round(255*color.r));
                this.mImage.data[idx++] = Math.min(255, Math.round(255*color.g));
                this.mImage.data[idx++] = Math.min(255, Math.round(255*color.b));
                this.mImage.data[idx++] = 255;          // alpha
                if(!this.fMoveToNextPixelAdaptive()) done = true;

                if(this.mTimer.fGetTimeFromStartMS() >= this.mTracingTimeMilliseconds) done = true;
            }
            this.fPostRedisplay(true);
            samSafeRequestAnimFrame(samBigRenderLoop);
        }
        ctx.putImageData(this.mImage, 0, 0);
        if(1)
        {
            ctx.font="12pt Helvetica";
            ctx.textAlign="left";
            ctx.textBaseline="middle";
            ctx.fillStyle="rgb(64,64,200)";
            ctx.fillText("帧率：" + this.mFrameTimeCounter.fGetAverageFPS(), 20, 20);
        }
    };

    raytracer.fTraceRay = function(ray_org, ray_dir, recursion_level)
    {
        var r = 0, g = 0, b = 0;
        var t_closest = 1000000000.0;
        var loop =  this.mObjects.length;
        var best_hit_index = -1;
        for(var q=0; q<loop; q++)
        {
            var obj = this.mObjects[q];
            if(obj.mGeometryType == RAYTRACER_GEOM_SPHERE)
            {
                var values = this.fRaySphereIntersection(ray_org, ray_dir, q);
                if(values.t0 > 0.0 && values.t0 < t_closest)
                {
                    best_hit_index = q;
                    t_closest = values.t0;
                }
            }
        }
        // did we hit an object? if so, do shading
        if(best_hit_index>=0)
        {
            obj = this.mObjects[best_hit_index];
            // compute intersection point
            var Px = ray_org.x + ray_dir.x * t_closest;
            var Py = ray_org.y + ray_dir.y * t_closest;
            var Pz = ray_org.z + ray_dir.z * t_closest;
            var normal = this.fComputeSphereNormal(best_hit_index, Px, Py, Pz);     // TODO: should check which type of object etc...
            r = obj.mAmbient.r;
            g = obj.mAmbient.g;
            b = obj.mAmbient.b;
            for(var l=0; l<this.mLights.length; l++)
            {
                var light = this.mLights[l];
                var Lx = light.mPosition.x - Px;
                var Ly = light.mPosition.y - Py;
                var Lz = light.mPosition.z - Pz;
                var len = Math.sqrt(Lx*Lx + Ly*Ly + Lz*Lz);
                var inv_len =1.0 / len;
                Lx *= inv_len; Ly *= inv_len; Lz *= inv_len;            // normalize light vector
                //if(true)
                if(!this.fIsInShadow(Px,Py,Pz, Lx,Ly,Lz, l, len))
                {
                    var N_dot_L = Lx * normal.x + Ly * normal.y + Lz * normal.z;
                    if(N_dot_L > 0.0)
                    {
                        // compute the half vector, normalized
                        var Hx = Lx - ray_dir.x;    // - ray_dir since, we should computed L+V, where V points towards the ray origin
                        var Hy = Ly - ray_dir.y;
                        var Hz = Lz - ray_dir.z;
                        inv_len = 1.0 / Math.sqrt(Hx*Hx + Hy*Hy + Hz*Hz);
                        Hx *= inv_len; Hy *= inv_len; Hz *= inv_len;            // normalize half vector
                        var N_dot_H = Hx * normal.x + Hy * normal.y + Hz * normal.z;
                        if(N_dot_H > 0.0)
                        {
                            // compute light color times dot(N,L)
                            var light_dot_r = light.mColor.r * N_dot_L;
                            var light_dot_g = light.mColor.g * N_dot_L;
                            var light_dot_b = light.mColor.b * N_dot_L;

                            N_dot_H = Math.pow(N_dot_H, obj.mSpecExponent);
                            var spec_r = obj.mSpecular.r * N_dot_H;
                            var spec_g = obj.mSpecular.g * N_dot_H;
                            var spec_b = obj.mSpecular.b * N_dot_H;

                            r += (spec_r + obj.mDiffuse.r) * light_dot_r;
                            g += (spec_g + obj.mDiffuse.g) * light_dot_g;
                            b += (spec_b + obj.mDiffuse.b) * light_dot_b;
                        }
                    }
                }
            }
            if(obj.mSpecExponent > 15.0 && recursion_level < 2)   // kind of arbitrary: we spec exponent > 15.0, then we trace reflection rays
            {
                var reflected_color = this.fTraceReflectedRay(Px,Py,Pz, normal, ray_org, ray_dir, recursion_level);
                r += reflected_color.r * obj.mSpecular.r;
                g += reflected_color.g * obj.mSpecular.g;
                b += reflected_color.b * obj.mSpecular.b;
            }
            return {r:r, g:g, b:b};
        }
        //console.log("tracing ray at: " + this.mCurrentPixelX + ", " + this.mCurrentPixelY);
        return {r:0.2, g:0.2, b:0.2};
    };

    raytracer.fTraceReflectedRay = function(Px,Py,Pz, normal, ray_org, ray_dir, recursion_level)
    {
        recursion_level++;
        // compute reflection vector, according to our linear algebra book... :-)
        var dot2 = 2.0 * (normal.x*ray_dir.x + normal.y*ray_dir.y + normal.z*ray_dir.z);
        var reflected_dir = {};
        reflected_dir.x = ray_dir.x - dot2 * normal.x;
        reflected_dir.y = ray_dir.y - dot2 * normal.y;
        reflected_dir.z = ray_dir.z - dot2 * normal.z;
        var new_ray_org = {};
        new_ray_org.x = Px + 0.00001 * normal.x;
        new_ray_org.y = Py + 0.00001 * normal.y;
        new_ray_org.z = Pz + 0.00001 * normal.z;
        return this.fTraceRay(new_ray_org, reflected_dir, recursion_level);
    };

    raytracer.fIsInShadow = function(Px,Py,Pz, Lx,Ly,Lz, light_index, light_length)
    {
        var ray_org = {};
        ray_org.x = Px; ray_org.y = Py; ray_org.z = Pz;
        var ray_dir = {};
        ray_dir.x = Lx; ray_dir.y = Ly; ray_dir.z = Lz;
        var loop = this.mObjects.length;
        for(var q=0; q<loop; q++)
        {
            var obj = this.mObjects[q];
            if(obj.mGeometryType == RAYTRACER_GEOM_SPHERE)
            {
                var values = this.fRaySphereIntersection(ray_org, ray_dir, q);
                if(values.t0 > 0.00001 && values.t0 < light_length) return true;
            }
        }
        return false;
    };

    raytracer.fTracingDone = function()
    {
        return this.mCurrentPixelY > this.mParentCanvas.height;     // returns a bool: true if this.mCurrentPixelY > this.mParentCanvas.height
    };

    // the adaptive fMoveToNextPixelAdaptive() works like this, where 0=non-traced pixel, X=traced pixel in pass X
    // --------------------------------------
    // 10001000       10201020       13231323
    // 00000000       20202020       23232323
    // 00000000       20202020       23232323
    // 00000000  ==>  20202020  ==>  23232323  ==> DONE
    // 10001000       10201020       13231323
    // 00000000       20202020       23232323
    // 00000000       20202020       23232323
    // 00000000       20202020       23232323
    // --------------------------------------
    // move over pixels with "bigger pixels" first (e.g., 16x16), and then switching to 8x8, and so on -- to get a nice update of the image
    raytracer.fMoveToNextPixelAdaptive = function()
    {
        var w   = this.mParentCanvas.width;
        var h   = this.mParentCanvas.height;
        var ts  = this.mTileSize;
        var cts = this.mCurrentTileSize;
        if(cts == ts)     // mTileSize is the biggest tile size -- just walk over the grid with this one -- no previous passes has filled any pixels...
        {
            this.mCurrentPixelX += cts;
            if(this.mCurrentPixelX >= w)
            {
                this.mCurrentPixelX = 0;
                this.mCurrentPixelY += cts;
                if(this.mCurrentPixelY >= h)
                {
                    if(ts == 1) return false;                           // done with the image if ts==1
                    else                                                // start with new tile size
                    {
                        this.mCurrentTileSize >>= 1;                    // divide by 2
                        this.mCurrentPixelX = this.mCurrentTileSize;
                        this.mCurrentPixelY = 0;
                    }
                }
            }
        }
        else    // at this point, we have already filled in a number of pixels
        {
            var y = this.mCurrentPixelY / cts;
            if(y & 1)                           // odd number: then step by cts, otherwise step by 2*cts (because we already filled in half the steps)
            {
                this.mCurrentPixelX += cts;
                if(this.mCurrentPixelX >= w)
                {
                    this.mCurrentPixelX = cts;
                    this.mCurrentPixelY += cts;
                    if(this.mCurrentPixelY >= h)
                    {
                        if(cts == 1) return false;                          // done with the image if ts==1
                        else                                                // start with new tile size
                        {
                            this.mCurrentTileSize >>= 1;                    // divide by 2
                            this.mCurrentPixelX = this.mCurrentTileSize;
                            this.mCurrentPixelY = 0;
                        }
                    }
                }
            }
            else                                // even number: step by 2*cts, because we have filled in some pixels
            {
                this.mCurrentPixelX += (cts << 1);
                if(this.mCurrentPixelX >= w)
                {
                    this.mCurrentPixelX = 0;
                    this.mCurrentPixelY += cts;
                    if(this.mCurrentPixelY >= h)
                    {
                        if(cts == 1) return false;                          // done with the image if ts==1
                        else                                                // start with new tile size
                        {
                            this.mCurrentTileSize >>= 1;                    // divide by 2
                            this.mCurrentPixelX = this.mCurrentTileSize;
                            this.mCurrentPixelY = 0;
                        }
                    }
                }
            }
        }
        return true;
    };

    raytracer.fMoveToNextPixel = function()
    {
        this.mCurrentPixelX += this.mCurrentTileSize;
        if(this.mCurrentPixelX >= this.mParentCanvas.width)
        {
            this.mCurrentPixelX = 0;
            this.mCurrentPixelY += this.mCurrentTileSize;
            if(this.mCurrentPixelY >= this.mParentCanvas.height) return false;        // done with the image?!
        }
        return true;                                                                // not done with the image...
    };


    raytracer.fMoveCamera = function(canvas)
    {
        var samobj = canvas.mSamObj;
        var deltaX =  samobj.mPrevMouseCoordX - samobj.mMouseCoordX;
        if(this.mClickTouch == SAM_CLICK_TOUCH_DOWN)
        {
            if(deltaX !=0)
            {
                this.mCamera.fMoveCameraOnlyYRotation(deltaX*0.005);
                // make sure we do not get another movement:
                samobj.mPrevMouseCoordX = samobj.mMouseCoordX;
                samobj.mPrevMouseCoordY = samobj.mMouseCoordY;
                this.fResizeCanvas();                       // means we recompute tracer params, and start rendering from scratch...
            }
        }
    };

    //==============================================================================================
    // fResizeCanvas() is a "virtual" function from SamGame2DObj -- the user must implement this one
    //==============================================================================================
    raytracer.fResizeCanvas = function()
    {
        //console.log("   fResizeCanvas() --- SamGame2DObj()");
        var canvas = this.mParentCanvas;
        var ctx = canvas.getContext("2d");
        var width = samGetWindowWidth() * 0.6;
        var height = samGetWindowHeight() * 0.6;
        // for the ray tracer, we want an aspect ratio of 16:9
        if(height * 16.0 / 9.0 < width)
        {
            canvas.width = height * 16.0 / 9.0;
            canvas.height = height;
        }
        else
        {
            canvas.width = width;
            canvas.height = width * 9.0 / 16.0;
        }
        // next, make sure that the canvas is an even multiple of mTileSize in x and y
        canvas.width = Math.round(canvas.width / this.mTileSize) * this.mTileSize;
        canvas.height = Math.round(canvas.height / this.mTileSize) * this.mTileSize;

        //console.log("RayTracer canvas: " + canvas.width + " x " + canvas.height + "  win: " + samGetWindowWidth() + " x " + samGetWindowHeight());

        // now allocate new image with the size of the canvas and clear it to black...
        this.mImage = ctx.getImageData(0, 0, canvas.width, canvas.height);
        var img = this.mImage.data;
        var w = canvas.width;
        var h = canvas.height;
        var i=0;
        for(var y=0; y < h; y++)
        {
            for(var x=0; x < w; x++)
            {
                img[i++] = 0;
                img[i++] = 0;
                img[i++] = 0;
                img[i++] = 255;
            }
        }
        ctx.putImageData(this.mImage, 0, 0);    // should probably be removed later...

        this.mCamera.fComputeRayTracerCameraParameters(canvas.width, canvas.height, 5.0, 5.0*canvas.height/canvas.width);
        this.mTileSize = this.mOriginalTileSize;
        this.mCurrentTileSize  = this.mTileSize;
        this.mCurrentPixelX = 0;
        this.mCurrentPixelY = 0;
        this.mFirstPassDone = false;                // big tile size, then smaller, down to pixel level
        this.mSecondPassDone = false;               // then anti-aliasing mSubPixelSide * mSubPixelsSide extra rays...
    };

    //==============================================================================================
    // fRestart() initializes everything
    //==============================================================================================
    raytracer.fRestart = function()
    {
        this.fResizeCanvas();                           // recomputes a lot of the values
        this.fPostRedisplay(true);                      // time to start rendering new frames
        samSafeRequestAnimFrame(samBigRenderLoop);
    };

    raytracer.fAddLight = function(position, color)
    {
        var light = {};
        light.mPosition = position;
        light.mColor = {};
        light.mColor.r = color.x;
        light.mColor.g = color.y;
        light.mColor.b = color.z;
        this.mLights.push(light);
    };

    raytracer.fComputeSphereNormal = function(idx, Px, Py, Pz)
    {
        var sphere = this.mObjects[idx];
        var inv_radius = 1.0 /sphere.mRadius;
        var x = (Px - sphere.mCenter.x) * inv_radius;   // the cheapest way to compute a normalized normal for a sphere
        var y = (Py - sphere.mCenter.y) * inv_radius;
        var z = (Pz - sphere.mCenter.z) * inv_radius;
        return {x:x, y:y, z:z};
    };

    raytracer.fAddSphere = function(center, radius, ambient, diffuse, specular, spec_exponent, index_of_refraction)
    {
        var sphere = new SamGeometricObject(ambient, diffuse, specular, spec_exponent, index_of_refraction);
        sphere.mGeometryType = RAYTRACER_GEOM_SPHERE;
        sphere.mRadius = radius;
        sphere.mCenter = center;
        this.mObjects.push(sphere);
    };

    // assumes ray_dir is normalized
    raytracer.fRaySphereIntersection = function(ray_org,ray_dir, index)
    {
        //console.log("ray sphere isect, index = " + index);
        //console.log("ray org: " + ray_org.x + ", " +  ray_org.y + ", " + ray_org.z);
        //console.log("ray dir: " + ray_dir.x + ", " +  ray_dir.y + ", " + ray_dir.z);
        var sphere = this.mObjects[index];
        //console.log("sphere: " + sphere.mCenter.x + ", " +  sphere.mCenter.y + ", " + sphere.mCenter.z + " .. radius: " + sphere.mRadius);
        var sc_x = ray_org.x - sphere.mCenter.x;
        var sc_y = ray_org.y - sphere.mCenter.y;
        var sc_z = ray_org.z - sphere.mCenter.z;
        var b = sc_x * ray_dir.x + sc_y * ray_dir.y + sc_z * ray_dir.z;
        var c = sc_x * sc_x + sc_y * sc_y + sc_z * sc_z - sphere.mRadius*sphere.mRadius;
        var b2_c = b*b - c;
        var t0 = -1, t1 = -1;
        if(b2_c < 0.0)          // no solution? return two negative values (-1)...
        {
            return {t0:t0, t1:t1};
        }
        else
        {
            var sqrt_b2_c = Math.sqrt(b2_c);
            t0 = -b - sqrt_b2_c;
            t1 = -b + sqrt_b2_c;
            if(t0 > 0.0) return {t0:t0, t1:t1};                         // we only have positive intersection, so just return them: all is good
            else if(t0 <=0.0 && t1 > 0.0) return {t0:t1, t1:-1.0};      // t0 <=0, and t1>0, so return t1 in t0
            else return {t0:-1.0, t1:-1.0};                             // else no intersection, so return -1, -1
        }
    };

    raytracer.fRegisterMouseTouch = function(our_event)
    {
        this.mClickTouch = our_event;
        this.mParentCanvas.mSamObj.mPrevMouseCoordX = this.mParentCanvas.mSamObj.mMouseCoordX;
        this.mParentCanvas.mSamObj.mPrevMouseCoordY = this.mParentCanvas.mSamObj.mMouseCoordY;
        if(this.mClickTouch == SAM_CLICK_TOUCH_DOWN)
        {
            //console.log("Mouse/click TOUCH DOWN");
            this.fRestart();
        }
        //else console.log("Mouse/click UP")
    };

    //========================================================================================
    // more initalization code (moved it here, so I can call fAddSphere() etc)
    //========================================================================================

    // init scene... and camera...
    raytracer.mGameState = RAYTRACER_WELCOME;
    raytracer.mOriginalTileSize = 8;
    raytracer.mTileSize = raytracer.mOriginalTileSize;
    raytracer.mTracingTimeMilliseconds = 50;        // how long we trace approximately, before showing result
    raytracer.mSubPixelSide = 4;                    // means that pixel will be divided into mSubPixelSide * mSubPixelSide subpixels, and AA computed in a second pass.
    raytracer.mWaitingForUserToClickStart = true;

    // the geometry
    raytracer.mObjects = [];
    raytracer.fAddSphere(new Vec3(0.0, 0.80, 0.0),  0.750,  new Vec3(0.2,0.2,0.2), new Vec3(0.5,0.5,0.5), new Vec3(0.5,0.5,0.5), 25, 0.0);

    const num_spheres = 8;
    const radius = 1.5;
    for(var q=0; q<8; q++)
    {
        var angle = q * 2.0 * Math.PI / num_spheres;
        var x = radius * Math.cos(angle);
        var z = radius * Math.sin(angle);
        var r = 0.7*(Math.cos(angle) + 1)*0.5;
        var g = 0.7*(Math.sin(angle) + 1)*0.5;
        var b = 0.4;
        raytracer.fAddSphere(new Vec3(x, 0.5+(-z+1)*0.5, z), 0.35,  new Vec3(0.1,0.1,0.1), new Vec3(r,g,b), new Vec3(0.5,0.5,0.5), 14, 0.0);
    }

    //raytracer.fAddSphere(new Vec3(-0.95, 0.55, +0.75), 0.25,  new Vec3(0.1,0.1,0.1), new Vec3(0.5,0.2,0.2), new Vec3(0.5,0.5,0.5), 14, 0.0);
    //raytracer.fAddSphere(new Vec3(+0.95, 0.55, +0.75), 0.25,  new Vec3(0.1,0.1,0.1), new Vec3(0.5,0.2,0.2), new Vec3(0.5,0.5,0.5), 14, 0.0);
    // add the "ground sphere"
    raytracer.fAddSphere(new Vec3(0.0, -200, 0.0), 200.0, new Vec3(0.2,0.2,0.2), new Vec3(0.2,0.2,0.2), new Vec3(0.2,0.2,0.2), 20, 0.0);

    // the lights
    raytracer.mLights = [];
    raytracer.fAddLight(new Vec3(-5.0, 10.0, 2.0), new Vec3(0.65, 0.65, 0.65));
    raytracer.fAddLight(new Vec3(+5.0, 10.0, 2.0), new Vec3(0.65, 0.65, 0.65));

    // init class to help with keeping track of frame time, and returning an average FPS
    raytracer.mFrameTimeCounter = new SamFPSCounter();
    raytracer.mFrameTimeCounter.fRestart();
    raytracer.mTimer = new SamTimerObj(100,1,SAM_INTERPOLATION_SMOOTHSTEP); // arguments do not matter -- we will just use it for timing

    raytracer.mOrignalCamera = new SamCameraObj(canvas, new Vec3(0.0, 2.0, 4.0), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.5, 0.0), 2.0);
    raytracer.mCamera        = new SamCameraObj(canvas, new Vec3(0.0, 2.0, 4.0), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.5, 0.0), 2.0);

    raytracer.mOrignalCamera.fSetCameraMovementType(CAMERA_ONLY_Y_ROTATION);
    raytracer.mCamera.fSetCameraMovementType(CAMERA_ONLY_Y_ROTATION);

    //-----------------------------------------------------------------------------------------------------------
    // init all the text windows (with smooth in and smooth out)
    //-----------------------------------------------------------------------------------------------------------
    //var text;
    //text = "Here, we will show you the concept of a vector in action. A vector is often visualized " +
    //       "as an arrow. In this interactive illustration, which actually is a small game, the direction " +
    //       "and the velocity of a moving ball is vector. The orientation of the arrow reveals its " +
    //       "direction, while the length is proportional to the ball's speed. Move the paddle with the " +
    //       "LEFT/RIGHT keys or touch/drag to control it. \n \n Start by clicking/touching! ";
    //game2D.mWelcomeTextWindow = new SamTextWindowObj();
    //game2D.mWelcomeTextWindow.fSetUp(0.2, 0.2, 0.6, 0.4,  100,140,250, 0.5,   0, 0, 0, 0.5);
    //game2D.mWelcomeTextWindow.fSetText("bold 12pt Helvetica", "Welcome!", "12pt Helvetica" , text, 0, 0, 0, 0.8);
    //game2D.mWelcomeTextWindow.fStartSmoothIn();



}

function samRayTracerRestartButtonClicked(canvas_name)
{
    var canvas = document.getElementById(canvas_name);
    var raytracer = canvas.mSamObj.mSamGame2DObj;
    if(raytracer != null)
    {
        raytracer.mWaitingForUserToClickStart = false;
        raytracer.fRestart();
    }
}
