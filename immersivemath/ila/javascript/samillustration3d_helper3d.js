///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Str�m and Tomas Akenine-M�ller
///////////////////////////////////////////////////////////////////////////////////////////////
// samillustrator3d.js became too big, so the functions for SamIllustrator3DObj continues
// in this file -- trying to concentrate the 3D stuff into this file....
///////////////////////////////////////////////////////////////////////////////////////////////


/**
 * setupCamera() -- set up the most important parameters for the 3D cameras
    args: an array of SamCameraObjs...
 */
SamIllustration3DObj.prototype.fSetupCameras = function(camera_array)
{
    this.mCameras = camera_array;
};

SamIllustration3DObj.prototype.fGetCurrentCamera = function()
{
    var curr_anim_step = this.mParentCanvas.mSamObj.mCurrentAnimationStep;
    if(curr_anim_step < this.mCameras.length )
    {
        return this.mCameras[curr_anim_step];
    }
    else return this.mCameras[this.mCameras.length - 1];
};

/**
 * fAdd3DPoint() -- generate a 3D point by using three indices into the mValues1D list...
 * @param idx1D_1  -- index to 1st coordinate (x)
 * @param idx1D_2  -- index to 2nd coordinate (y)
 * @param idx1D_3  -- index to 3rd coordinate (z)
 * @return {Number}  -- returns the index of the 3D point
 */
SamIllustration3DObj.prototype.fAdd3DPoint = function(idx1D_1, idx1D_2, idx1D_3)
{
    var point3D;
    point3D = {};
    point3D.mValueIdx1 = idx1D_1;
    point3D.mValueIdx2 = idx1D_2;
    point3D.mValueIdx3 = idx1D_3;
    point3D.mEyeSpacePosition  = new Vec3(0,0,0);   // these will be computed every frame depending one camera pos etc
    point3D.mProjectedPosition = new Vec2(0,0);
    // Below only used if Anaglyph is used, so it is a bit wasteful to declare it for all points
    // but I couldnt think of a better way to solve this.
    point3D.mProjectedPositionLeft = new Vec2(0,0);
    point3D.mInteractivityBooleanArray = [];    // Can be interacted in all stages. 
    this.mPoints3D.push(point3D);
    return this.mPoints3D.length-1;             // return the index of the 3D point
};

// fLazyAdd3DPoint: adds a 3D point by just specifying an x-, y-, and a z-coordinate.
//   this is not as flexible as adding three 1D points, and creating a 3D point from them, but this
//   is much faster when you just want a single point.
SamIllustration3DObj.prototype.fLazyAdd3DPoint = function(x_coord, y_coord, z_coord, can_be_moved)
{
    var px_idx = this.fAdd1DPoint(x_coord, can_be_moved);
    var py_idx = this.fAdd1DPoint(y_coord, can_be_moved);
    var pz_idx = this.fAdd1DPoint(z_coord, can_be_moved);
    return this.fAdd3DPoint(px_idx, py_idx, pz_idx);
};

// fAdd3DLine()
//      add a 3D line, possibly dashed, and possibly with an arrowhead for SamIllustration3DObj
SamIllustration3DObj.prototype.fAdd3DLine = function(point3D_idx1, point3D_idx2, color, linewidth, bArrowHead, bDashed, dash_fill, dash_space)
{
    var line;
    line = {};
    line.mObjectType = SAM_OBJECT_TYPE_3D_LINE;         // indicating that this is a 3D line!
    line.mIsAnimated = false;
    line.mVisibilityBooleans = [];                      // this one is for simple on/off animation
    line.mColor = color;
    // and here comes the line specific variables
    line.mPointIdx1 = point3D_idx1;                     // this is an index to a 3D point
    line.mPointIdx2 = point3D_idx2;                     // this is an index to a 3D point
    line.mLineWidth = linewidth;
    line.mHasArrowHead = bArrowHead;
    line.mIsDashed = bDashed;
    line.mDashFill = dash_fill;
    line.mDashSpace = dash_space;
    line.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(line);
    return this.mObjects.length-1;
};

// add an animated 3D line (from one line to another...) (interpolating position and color)
SamIllustration3DObj.prototype.fAddAnimated3DLine = function(line_idx1, line_idx2, milli_seconds_per_anim, num_repeats, interpolation_type, display_line_at_end)
{
    var anim_line;
    anim_line = {};
    // the following four lines are just for developing our interactive illustrations...
    // ...may help find errors when setting up a new illustration
    if(line_idx1>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimated3DLine line_idx1 too big...");
    if(line_idx2>= this.mObjects.length) console.log("SamIllustration3DObj.fAddAnimated3DLine line_idx2 too big...");
    if(this.mObjects[line_idx1].mObjectType != SAM_OBJECT_TYPE_3D_LINE) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx1 is not a 3D LINE...");
    if(this.mObjects[line_idx2].mObjectType != SAM_OBJECT_TYPE_3D_LINE) console.log("SamIllustration3DObj.fAddAnimatedLine line_idx2 is not a 3D LINE...");
    anim_line.mObjectType = SAM_OBJECT_TYPE_3D_LINE;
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

SamIllustration3DObj.prototype.fAdd3DPolygon = function(array_of_3D_idxs, linewidth, linecolor, fillcolor, bIsFilled)
{
    var poly;
    poly = {};
    poly.mObjectType = SAM_OBJECT_TYPE_3D_POLYGON;      // indicating that this is a 3D polygon!
    poly.mIsAnimated = false;
    poly.mVisibilityBooleans = [];                      // this one is for simple on/off animation
    poly.mColor = linecolor;                            // line color
    poly.mFillColor = fillcolor;                        // fill color
    poly.mLineWidth = linewidth;
    poly.mIsFilled = bIsFilled;
    poly.mVerticesIdxArray = array_of_3D_idxs;
    poly.mComputeDiffuseLighting = false;
    poly.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(poly);
    return this.mObjects.length-1;
};

SamIllustration3DObj.prototype.fAdd3DPointCloud = function(array_of_3D_idxs)
{
    var pointcloud;
    pointcloud = {};
    pointcloud.mObjectType = SAM_OBJECT_TYPE_3D_POINT_CLOUD;      // indicating that this is a 3D point cloud!
    pointcloud.mIsAnimated = false;
    pointcloud.mVisibilityBooleans = [];                      // this one is for simple on/off animation
    // The following ones are not used for point clouds
//    pointcloud.mColor = linecolor;                            // line color
//    pointcloud.mFillColor = fillcolor;                        // fill color
//    pointcloud.mLineWidth = linewidth;
//    pointcloud.mIsFilled = bIsFilled;
    pointcloud.mVerticesIdxArray = array_of_3D_idxs;
    pointcloud.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(pointcloud);
    return this.mObjects.length-1;
};



// a polygon always with lines around it, and their line width varies from min_linewidth to max_linewidth
// based on distance to center of 3D polygon in eye space.
// this is designed in order to give a depth cues to the polygons
SamIllustration3DObj.prototype.fAdd3DPolygonDepthCueLines = function(array_of_3D_idxs, min_linewidth, max_linewidth, linecolor, fillcolor, bIsFilled)
{
    var poly;
    poly = {};
    poly.mObjectType = SAM_OBJECT_TYPE_3D_POLYGON_DEPTH_CUE_LINES;  // indicating that this is a 3D polygon with depth cue lines
    poly.mIsAnimated = false;
    poly.mVisibilityBooleans = [];                                  // this one is for simple on/off animation
    poly.mColor = linecolor;                                        // line color
    poly.mFillColor = fillcolor;                                    // fill color
    poly.mMinLineWidth = min_linewidth;
    poly.mMaxLineWidth = max_linewidth;
    poly.mIsFilled = bIsFilled;
    poly.mVerticesIdxArray = array_of_3D_idxs;
    poly.mComputeDiffuseLighting = false;
    poly.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(poly);
    return this.mObjects.length-1;
};

// a polygon always with lines around it, and their line width varies from min_linewidth to max_linewidth
// based on distance to center of 3D polygon in eye space.
// this is designed in order to give a depth cues to the polygons
// this function has an array (array_booleans) to indicate which edges should be drawn.
SamIllustration3DObj.prototype.fAdd3DPolygonDepthCueLinesBool = function(array_of_3D_idxs, array_booleans, min_linewidth, max_linewidth, linecolor, fillcolor, bIsFilled)
{
    var poly;
    poly = {};
    poly.mObjectType = SAM_OBJECT_TYPE_3D_POLYGON_DEPTH_CUE_LINES_BOOL;
    poly.mIsAnimated = false;
    poly.mVisibilityBooleans = [];                                  // this one is for simple on/off animation
    poly.mEdgeBooleans = array_booleans;
    poly.mColor = linecolor;                                        // line color
    poly.mFillColor = fillcolor;                                    // fill color
    poly.mMinLineWidth = min_linewidth;
    poly.mMaxLineWidth = max_linewidth;
    poly.mIsFilled = bIsFilled;
    poly.mVerticesIdxArray = array_of_3D_idxs;
    poly.mComputeDiffuseLighting = false;
    poly.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(poly);
    return this.mObjects.length-1;
};

SamIllustration3DObj.prototype.fAdd3DCircle = function(center3d_idx, x_axis3d_idx, y_axis3d_idx, radius,
                                                        start_angle, end_angle, color, linewidth, bFilled, num_vertices)
{
    var circle3d;
    circle3d = {};
    circle3d.mObjectType = SAM_OBJECT_TYPE_3D_CIRCLE;       // indicating that this is a 3D circle
    circle3d.mIsAnimated = false;
    circle3d.mVisibilityBooleans = [];                      // this one is for simple on/off animation
    circle3d.mColor = color;                                // color
    circle3d.mLineWidth = linewidth;
    // and here comes the circle3d specific variables
    circle3d.mCenterIdx   = center3d_idx;                   // note: this is an index to a 3D point
    circle3d.mXAxisIdx    = x_axis3d_idx;                   // note: this is an index to a 3D point
    circle3d.mYAxisIdx    = y_axis3d_idx;                   // note: this is an index to a 3D point
    circle3d.mRadius      = radius;
    circle3d.mStartAngle  = start_angle;
    circle3d.mEndAngle    = end_angle;
    circle3d.mIsFilled    = bFilled;
    circle3d.mNumVertices = num_vertices;
    circle3d.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(circle3d);
    return this.mObjects.length-1;
};

// this is a circle with radius in pixels, always screen-aligned
SamIllustration3DObj.prototype.fAdd3DCirclePixelRadius = function(center3d_idx, radius, linewidth, linecolor, fillcolor, bFilled)
{
    var circle3d;
    circle3d = {};
    circle3d.mObjectType = SAM_OBJECT_TYPE_3D_SIMPLE_CIRCLE;        // indicating that this is a 3D simple circle, i.e., with radius in pixel, always screen-aligned
    circle3d.mIsAnimated = false;
    circle3d.mVisibilityBooleans = [];                              // this one is for simple on/off animation
    circle3d.mColor = linecolor;                                    // color
    circle3d.mLineWidth = linewidth;
    circle3d.mFillColor = fillcolor;
    // and here comes the circle3d specific variables
    circle3d.mCenterIdx   = center3d_idx;                           // note: this is an index to a 3D point
    circle3d.mRadius      = radius;
    circle3d.mIsFilled    = bFilled;
    circle3d.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(circle3d);
    return this.mObjects.length-1;
};

// this is a circle with radius in pixels, always screen-aligned
SamIllustration3DObj.prototype.fAdd3DBlackPixel = function(center3d_idx)
{
    var blackpixel3d;
    blackpixel3d = {};
    blackpixel3d.mObjectType = SAM_OBJECT_TYPE_3D_BLACK_PIXEL;        // indicating that this is a 3D simple circle, i.e., with radius in pixel, always screen-aligned
    blackpixel3d.mIsAnimated = false;
    blackpixel3d.mVisibilityBooleans = [];                              // this one is for simple on/off animation
//    blackpixel3d.mColor = linecolor;                                  // not used
//    blackpixel3d.mLineWidth = linewidth;
//    blackpixel3d.mFillColor = fillcolor;
    // and here comes the blackpixel3d specific variables
    blackpixel3d.mCenterIdx   = center3d_idx;                           // note: this is an index to a 3D point
    blackpixel3d.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(blackpixel3d);
    return this.mObjects.length-1;
};

// helper function: returns the end points of a line...
SamIllustration3DObj.prototype.fGet3DLineEndPoints = function(line3d_idx)
{
    // making it easier to find errors while constructing new illustrations:
    if(line3d_idx >= this.mObjects.length) console.log("SamIllustration3DObj.fGet2DLineEndPoints line3d_idx too big...");
    var x0, y0, z0, x1, y1, z1;
    var line = this.mObjects[line3d_idx];
    var pidx1 = line.mPointIdx1;
    var pidx2 = line.mPointIdx2;

    // get the points
    var point1 = this.mPoints3D[pidx1];
    var point2 = this.mPoints3D[pidx2];

    // get the 1D values
    x0 = this.fGet1DPointValue(point1.mValueIdx1);
    y0 = this.fGet1DPointValue(point1.mValueIdx2);
    z0 = this.fGet1DPointValue(point1.mValueIdx3);
    x1 = this.fGet1DPointValue(point2.mValueIdx1);
    y1 = this.fGet1DPointValue(point2.mValueIdx2);
    z1 = this.fGet1DPointValue(point2.mValueIdx3);

    return {x0:x0, y0:y0, z0:z0, x1:x1, y1:y1, z1:z1};
};

SamIllustration3DObj.prototype.fTransformPointToCameraSpace = function(camera, wx, wy, wz)
{
    wx += camera.mTx;                                               // do the translation
    wy += camera.mTy;
    wz += camera.mTz;
    var x = camera.mSx * wx + camera.mSy * wy + camera.mSz * wz;    // change the coordinate system
    var y = camera.mUx * wx + camera.mUy * wy + camera.mUz * wz;
    var z = camera.mBx * wx + camera.mBy * wy + camera.mBz * wz;
    return {x:x, y:y, z:z};
};

// this one includes projection
SamIllustration3DObj.prototype.fTransformPointToScreenSpace = function(camera, wx, wy, wz)
{
    wx += camera.mTx;                                               // do the translation
    wy += camera.mTy;
    wz += camera.mTz;
    var x = camera.mSx * wx + camera.mSy * wy + camera.mSz * wz;    // change the coordinate system
    var y = camera.mUx * wx + camera.mUy * wy + camera.mUz * wz;
    var z = camera.mBx * wx + camera.mBy * wy + camera.mBz * wz;

    if(z != 0.0)                                                    // avoid division by zero
    {
        var inv_z = - camera.mNearPlane / z;
        x = x * inv_z;
        y =y * inv_z;
    }
    return {x:x, y:y};
};


SamIllustration3DObj.prototype.fTransformFrom3DTo2DOffset = function(xoffset)
{
    var camera = this.fGetCurrentCamera();
    var nearplane = camera.fGetNearPlane();
    var xform = camera.fGetObjectToEyeSpaceTransform();
    var Tx = xform.translation.x;       // get translation vector
    var Ty = xform.translation.y;
    var Tz = xform.translation.z;
    var Sx = xform.side_vec.x;          // get side vector
    var Sy = xform.side_vec.y;
    var Sz = xform.side_vec.z;
    var Ux = xform.up_vec.x;            // get up vector
    var Uy = xform.up_vec.y;
    var Uz = xform.up_vec.z;
    var Bx = xform.backward_vec.x;      // get backward vector
    var By = xform.backward_vec.y;
    var Bz = xform.backward_vec.z;

    //xform.translation.print("translation");
    //xform.side_vec.print("side");
    //xform.up_vec.print("up");
    //xform.backward_vec.print("back");

    var loop = this.mPoints3D.length;
    var p, x, y, z;
    var inv_z;
    for(var q=0; q<loop; q++)
    {
        p = this.mPoints3D[q];
	// We add xoffset * side vector to move from center to left eye or right eye.
        x = this.fGet1DPointValue(p.mValueIdx1) + Sx * xoffset;
        y = this.fGet1DPointValue(p.mValueIdx2) + Sy * xoffset;
        z = this.fGet1DPointValue(p.mValueIdx3) + Sz * xoffset;
        //console.log("orig pt: (" + x + ", " + y + ", " + z + ")");
        x += Tx;
        y += Ty;
        z += Tz;
        //console.log("tran pt: (" + x + ", " + y + ", " + z + ")");

        p.mEyeSpacePosition.x = Sx * x + Sy * y + Sz * z;
        p.mEyeSpacePosition.y = Ux * x + Uy * y + Uz * z;
        p.mEyeSpacePosition.z = Bx * x + By * y + Bz * z;
        //console.log("eyes pt: (" + p.mEyeSpacePosition.x + ", " + p.mEyeSpacePosition.y + ", " + p.mEyeSpacePosition.z + ")");

        if(p.mEyeSpacePosition.z != 0.0)        // avoid division by zero
        {
            inv_z = - nearplane / p.mEyeSpacePosition.z;
            p.mProjectedPosition.x = p.mEyeSpacePosition.x * inv_z;
            p.mProjectedPosition.y = p.mEyeSpacePosition.y * inv_z;
        }

        //p.mProjectedPosition.print("projected");

        //console.log("--");
    }

    var shiftBackAmount;
    if(this.mIsAnaglyph)
    {
        // Now treat xoffset times the side vector as a point to see how many pixels we
        // should move back to get the center in the center. (The value is not in pixels
        // but in "paper coordinates" and will be pixels later.)
        //
        // (We are using a skewed frustum analyphs which is the best way to render anaglyphs.)
        x = Sx * xoffset;
        y = Sy * xoffset;
        z = Sz * xoffset;
        x += Tx;
        y += Ty;
        z += Tz;
        var sideEyeX = Sx * x + Sy * y + Sz * z;
        //var sideEyeY = Ux * x + Uy * y + Uz * z;
        var sideEyeZ = Bx * x + By * y + Bz * z;
        if(sideEyeZ != 0.0)        // avoid division by zero
        {
            inv_z = - nearplane / sideEyeZ;
            shiftBackAmount = sideEyeX * inv_z;
        }
    }
    else
	shiftBackAmount = 0;

    return shiftBackAmount;

};

SamIllustration3DObj.prototype.fTransformFrom3DTo2D = function()
{
    // For non-analgyph images we do not care about the shiftBackAmount.
    this.fTransformFrom3DTo2DOffset(0.0);
};


SamIllustration3DObj.prototype.fTransform3D = function()
{
    if(this.mCameras.length == 0) return;        // if there is no defined 3D camera, then we cannot really project etc, so return...
    this.fTransformFrom3DTo2D();
};

SamIllustration3DObj.prototype.fTransform3DAnaglyph = function()
{
    if(this.mCameras.length == 0) return;        // if there is no defined 3D camera, then we cannot really project etc, so return...

    // First project for the left eye. This means we should move everything 6.25 cm / 2 to the right.
    // (6.25 cm is the approximate distance between the eyes of American males according to 
    // wikipedia http://en.wikipedia.org/wiki/Pupillary_distance. It also happens to be the distance
    // between Jacob's eyes... :-)
    var shiftBackAmountLeft = this.fTransformFrom3DTo2DOffset(3.125);
     // Now copy all the points from p.mProjectedPosition to p.mProjectedPositionLeft:

    var loop = this.mPoints3D.length;
    var p, q;
    for(q=0; q<loop; q++)
    {
        p = this.mPoints3D[q];
    	// We subtract 0.05 so that the center point goes to the center
        p.mProjectedPositionLeft.x = p.mProjectedPosition.x - shiftBackAmountLeft;
        p.mProjectedPositionLeft.y = p.mProjectedPosition.y;
    }

    // Now project for the right eye. This means shifting everything 3.125 in the other direction.
    // The generated projections will be available in p.mEyeSpacePosition, which is OK.
    var shiftBackAmountRight = this.fTransformFrom3DTo2DOffset(-3.125);

    for(q=0; q<loop; q++)
    {
        p = this.mPoints3D[q];
        p.mProjectedPosition.x = p.mProjectedPosition.x - shiftBackAmountRight;
    }
};

SamIllustration3DObj.prototype.fComputeDepth3DLine = function(obj_idx)
{
    var line3D = this.mObjects[obj_idx];
    var pidx1 = line3D.mPointIdx1;              // get the two indices
    var pidx2 = line3D.mPointIdx2;
    var z1 = this.mPoints3D[pidx1].mEyeSpacePosition.z;
    var z2 = this.mPoints3D[pidx2].mEyeSpacePosition.z;

    this.mObjects[obj_idx].mAverageDepth = (z1 + z2) * 0.5;
};

SamIllustration3DObj.prototype.fRender3DLine = function(ctx, line_idx)
{
    var line3D = this.mObjects[line_idx];
    var pidx1 = line3D.mPointIdx1;              // get the two indices
    var pidx2 = line3D.mPointIdx2;
    var point1 = this.mPoints3D[pidx1];         // get the points
    var point2 = this.mPoints3D[pidx2];
    var x0 = point1.mProjectedPosition.x;       // get the projected 2D points
    var y0 = point1.mProjectedPosition.y;
    var x1 = point2.mProjectedPosition.x;
    var y1 = point2.mProjectedPosition.y;

    samRenderLine(this.mParentCanvas, ctx, x0, y0, x1, y1, line3D.mColor,
        line3D.mLineWidth, line3D.mHasArrowHead, line3D.mIsDashed, line3D.mDashFill, line3D.mDashSpace);
};

// The col arguments gives the color, useful for anaglyph rendering
// The useleft is a boolean variable that, if true, means we should use the coordinates
// projected for the left view. 
SamIllustration3DObj.prototype.fRender3DLineCol = function(ctx, line_idx, col, useleft)
{
    var line3D = this.mObjects[line_idx];
    var pidx1 = line3D.mPointIdx1;              // get the two indices
    var pidx2 = line3D.mPointIdx2;
    var point1 = this.mPoints3D[pidx1];         // get the points
    var point2 = this.mPoints3D[pidx2];
    var x0, x1, y0, y1;

    if(useleft)
    {
        x0 = point1.mProjectedPositionLeft.x;       // get the projected 2D points
        y0 = point1.mProjectedPositionLeft.y;
        x1 = point2.mProjectedPositionLeft.x;
        y1 = point2.mProjectedPositionLeft.y;
    }
    else
    {
        x0 = point1.mProjectedPosition.x;       // get the projected 2D points
        y0 = point1.mProjectedPosition.y;
        x1 = point2.mProjectedPosition.x;
        y1 = point2.mProjectedPosition.y;
    }
    samRenderLine(this.mParentCanvas, ctx, x0, y0, x1, y1, col, 
        line3D.mLineWidth, line3D.mHasArrowHead, line3D.mIsDashed, line3D.mDashFill, line3D.mDashSpace);
};

SamIllustration3DObj.prototype.fRender3DLineLeft = function(ctx, line_idx)
{
    // Will need to convert color instead of just selecting black. 
    // The correct thing to do is probably to find the intensity from
    // the color by using I = 0.299 R + 0.578 G + 0.117 B and then map
    // I=0 to (0,0,0) and I = 255 to (240, 0, 0).
    // Alpha can be handled separately
    var col = "rgba(0, 0, 0, 1.0)";
    this.fRender3DLineCol(ctx, line_idx, col, true);
};
SamIllustration3DObj.prototype.fRender3DLineRight = function(ctx, line_idx)
{
    // Will need to convert color instead of just selecting black. 
    // The correct thing to do is probably to find the intensity from
    // the color by using I = 0.299 R + 0.578 G + 0.117 B and then map
    // I=0 to (15,0,0) and I = 255 to (15, 240, 240);
    // Alpha can be handled separately
    var col = "rgba(25, 0, 0, 1.0)";
    this.fRender3DLineCol(ctx, line_idx, col, false);
};


SamIllustration3DObj.prototype.fComputeDepth3DPolygon = function(obj_idx)
{
    var poly = this.mObjects[obj_idx];
    var num_verts = poly.mVerticesIdxArray.length;
    var avgZ = 0.0;

    for(var q=0; q < num_verts; q++)
    {
        var idx = poly.mVerticesIdxArray[q];
        avgZ += this.mPoints3D[idx].mEyeSpacePosition.z;
    }

    this.mObjects[obj_idx].mAverageDepth = avgZ / num_verts;
};

// this only works for 3D polygons
SamIllustration3DObj.prototype.fActivateComputeDiffuseLighting = function(idx, turn_on) // turn_on = bool param
{
    this.mObjects[idx]. mComputeDiffuseLighting = turn_on;
};

SamIllustration3DObj.prototype.fComputeFillColorFor3DPolygon = function(poly)
{
    var fillColor = poly.mFillColor;
    if(poly.mComputeDiffuseLighting)
    {
        // compute normal
        var p0 = this.mPoints3D[poly.mVerticesIdxArray[0]].mEyeSpacePosition;
        var p1 = this.mPoints3D[poly.mVerticesIdxArray[1]].mEyeSpacePosition;
        var p2 = this.mPoints3D[poly.mVerticesIdxArray[2]].mEyeSpacePosition;

        var d0x = p1.x - p0.x;
        var d0y = p1.y - p0.y;
        var d0z = p1.z - p0.z;
        var d1x = p2.x - p0.x;
        var d1y = p2.y - p0.y;
        var d1z = p2.z - p0.z;

        var nx = d1y*d0z - d1z*d0y;
        var ny = d1z*d0x - d1x*d0z;
        var nz = d1x*d0y - d1y*d0x;
        var len = Math.sqrt(nx*nx + ny*ny + nz*nz);
        if(len > 0.0)                   // normalize
        {
            nx /= len;
            ny /= len;
            nz /= len;
        }
        const lx = 0.57735;             // light source direction
        const ly = 0.57735;
        const lz = -0.57735;

        var dot = Math.max(0.0, lx*nx + ly*ny + lz*nz);     // dot product N*L

        var col = samConvertRGBStringToIntegers(poly.mFillColor);
        col.r = Math.round(dot * col.r);       // diffuse shading
        col.g = Math.round(dot * col.g);
        col.b = Math.round(dot * col.b);
        if(col.hasAlpha) fillColor = "rgba(" + col.r + "," + col.g + ", " + col.b + "," + col.a + ")";
        else             fillColor = "rgb(" + col.r + "," + col.g + ", " + col.b + ")";
    }
    return fillColor;
};

SamIllustration3DObj.prototype.fRender3DPolygon = function(ctx, polyidx)
{
    var poly = this.mObjects[polyidx];
    var canvas = this.mParentCanvas;
    var pixel_pos;
    var num_verts = poly.mVerticesIdxArray.length;
    var vidx;
    var proj_pt;
    if(num_verts < 3) return;                           // no polygons with < 3 vertices

    vidx = poly.mVerticesIdxArray[0];
    proj_pt = this.mPoints3D[vidx].mProjectedPosition;
    pixel_pos = samToPixelCoord(canvas, proj_pt.x, proj_pt.y);

    ctx.beginPath();
    ctx.moveTo(pixel_pos.x, pixel_pos.y);
    for(var q=1; q < num_verts; q++)
    {
        vidx = poly.mVerticesIdxArray[q];
        proj_pt = this.mPoints3D[vidx].mProjectedPosition;
        pixel_pos = samToPixelCoord(canvas, proj_pt.x, proj_pt.y);
        ctx.lineTo(pixel_pos.x, pixel_pos.y);
    }
    ctx.closePath();

    if(poly.mIsFilled)
    {
        ctx.fillStyle = this.fComputeFillColorFor3DPolygon(poly);
        ctx.fill();
    }
    if(poly.mLineWidth > 0.0)
    {
        ctx.strokeStyle = poly.mColor;
        ctx.lineWidth = poly.mLineWidth;
        ctx.stroke();
    }
};
SamIllustration3DObj.prototype.fRender3DPointCloud = function(ctx, pointcloudidx)
{
    var pointcloud = this.mObjects[pointcloudidx];
    var canvas = this.mParentCanvas;
    var pixel_pos;
    var num_verts = pointcloud.mVerticesIdxArray.length;
    var vidx;
    var proj_pt;

    var r = 0;
    var g = 0;
    var b = 0;
    var a = 255;
    ctx.fillStyle = "rgba("+r+","+g+","+b+","+(a/255)+")";
    for(var q=0; q < num_verts; q++)
    {
        vidx = pointcloud.mVerticesIdxArray[q];
        proj_pt = this.mPoints3D[vidx].mProjectedPosition;
        pixel_pos = samToPixelCoord(canvas, proj_pt.x, proj_pt.y);
        ctx.fillRect( pixel_pos.x, pixel_pos.y, 1, 1 );
    }
};

// If the last variable useLeft is true we should use projected coordinates from the left view
// otherwise use the normal (right) view.
SamIllustration3DObj.prototype.fRender3DPolygonWithDepthCueLines = function(ctx, polyidx, useLeft)
{
    var poly = this.mObjects[polyidx];
    var canvas = this.mParentCanvas;
    var pixel_pos, vidx1, vidx2, q, proj_pt, z;
    var num_verts = poly.mVerticesIdxArray.length;
    var z1,z2,  t;

    if(num_verts < 3) return;                           // no polygons with < 3 vertices

    // find minZ and maxZ over the eye space positions of the center of the edges
    vidx1 = poly.mVerticesIdxArray[0];
    vidx2 = poly.mVerticesIdxArray[1];
    var minZ = (this.mPoints3D[vidx1].mEyeSpacePosition.z + this.mPoints3D[vidx2].mEyeSpacePosition.z) * 0.5;
    var maxZ = minZ;
    for(q=1; q < num_verts; q++)
    {
        vidx1  = poly.mVerticesIdxArray[q];
        vidx2 = poly.mVerticesIdxArray[(q+1) % num_verts];
        z1    = this.mPoints3D[vidx1].mEyeSpacePosition.z;
        z2    = this.mPoints3D[vidx2].mEyeSpacePosition.z;
        z     = (z1 + z2) * 0.5;
        minZ = Math.min(minZ, z);
        maxZ = Math.max(maxZ, z);
    }

    vidx1 = poly.mVerticesIdxArray[0];
    if(useLeft)
    	proj_pt = this.mPoints3D[vidx1].mProjectedPositionLeft;
    else
	    proj_pt = this.mPoints3D[vidx1].mProjectedPosition;
    pixel_pos = samToPixelCoord(canvas, proj_pt.x, proj_pt.y);

    // render filled interior first (if any
    if(poly.mIsFilled)
    {
        ctx.fillStyle = this.fComputeFillColorFor3DPolygon(poly);
        ctx.beginPath();
        ctx.moveTo(pixel_pos.x, pixel_pos.y);
        for(q=1; q < num_verts; q++)
        {
            vidx1 = poly.mVerticesIdxArray[q];
	        if(useLeft)
    		    proj_pt = this.mPoints3D[vidx1].mProjectedPositionLeft;
	        else
	    	    proj_pt = this.mPoints3D[vidx1].mProjectedPosition;
            pixel_pos = samToPixelCoord(canvas, proj_pt.x, proj_pt.y);
            ctx.lineTo(pixel_pos.x, pixel_pos.y);
        }
        ctx.closePath();
        ctx.fill();
    }

    // render the lines around the polygon with line width dependent on depth (Z): the closer the wider lines
    if(poly.mMinLineWidth >= 0.0 && poly.mMaxLineWidth >= 0)
    {
        ctx.strokeStyle = poly.mColor;
        for(q=0; q < num_verts; q++)
        {
            vidx1  = poly.mVerticesIdxArray[q];
            vidx2 = poly.mVerticesIdxArray[(q+1) % num_verts];
            z1    = this.mPoints3D[vidx1].mEyeSpacePosition.z;
            z2    = this.mPoints3D[vidx2].mEyeSpacePosition.z;
            t     = (maxZ - (z1+z2)*0.5) / (maxZ - minZ);
            ctx.lineWidth = (poly.mMaxLineWidth + t * (poly.mMinLineWidth - poly.mMaxLineWidth)) * gPointScale;
            ctx.beginPath();
	        if(useLeft)
		        proj_pt = this.mPoints3D[vidx1].mProjectedPositionLeft;
	        else
		        proj_pt = this.mPoints3D[vidx1].mProjectedPosition;
            pixel_pos = samToPixelCoord(canvas, proj_pt.x, proj_pt.y);
            ctx.moveTo(pixel_pos.x, pixel_pos.y);
	        if(useLeft)
		        proj_pt = this.mPoints3D[vidx2].mProjectedPositionLeft;     // TODO: this useLeft probably hurts perf inside loop.
	        else
		        proj_pt = this.mPoints3D[vidx2].mProjectedPosition;
            pixel_pos = samToPixelCoord(canvas, proj_pt.x, proj_pt.y);
            ctx.lineTo(pixel_pos.x, pixel_pos.y);
            ctx.stroke(); // TODO: move out of loop?!
        }
    }
};


SamIllustration3DObj.prototype.fRender3DPolygonWithDepthCueLinesLeft = function(ctx, polyidx)
{
    var poly = this.mObjects[polyidx];
    var saveFillColor = poly.mFillColor;
    var saveEdgeColor = poly.mColor;
    poly.mFillColor = "rgba(192, 0, 0, 0.5)";
    poly.mColor = "rgba(128, 0, 0, 0.5)";
    this.fRender3DPolygonWithDepthCueLines(ctx, polyidx, true);
    poly.mFillColor = saveFillColor;
    poly.mColor = saveEdgeColor;

};

SamIllustration3DObj.prototype.fRender3DPolygonWithDepthCueLinesRight = function(ctx, polyidx)
{
    var poly = this.mObjects[polyidx];
    var saveFillColor = poly.mFillColor;
    var saveEdgeColor = poly.mColor;
    poly.mFillColor = "rgba(15, 192, 192, 0.5)";
    poly.mColor = "rgba(15, 128, 128, 0.5)";
    this.fRender3DPolygonWithDepthCueLines(ctx, polyidx, false);
    poly.mFillColor = saveFillColor;
    poly.mColor = saveEdgeColor;
};

SamIllustration3DObj.prototype.fRender3DPolygonWithDepthCueLinesBool = function(ctx, polyidx)
{
    var poly = this.mObjects[polyidx];
    var canvas = this.mParentCanvas;
    var pixel_pos, vidx1, vidx2, q, proj_pt, z;
    var num_verts = poly.mVerticesIdxArray.length;
    var z1,z2,  t;

    if(num_verts < 3) return;                           // no polygons with < 3 vertices

    // find minZ and maxZ over the eye space positions of the center of the edges
    vidx1 = poly.mVerticesIdxArray[0];
    vidx2 = poly.mVerticesIdxArray[1];
    var minZ = (this.mPoints3D[vidx1].mEyeSpacePosition.z + this.mPoints3D[vidx2].mEyeSpacePosition.z) * 0.5;
    var maxZ = minZ;
    for(q=1; q < num_verts; q++)
    {
        vidx1  = poly.mVerticesIdxArray[q];
        vidx2 = poly.mVerticesIdxArray[(q+1) % num_verts];
        z1    = this.mPoints3D[vidx1].mEyeSpacePosition.z;
        z2    = this.mPoints3D[vidx2].mEyeSpacePosition.z;
        z     = (z1 + z2) * 0.5;
        minZ = Math.min(minZ, z);
        maxZ = Math.max(maxZ, z);
    }

    vidx1 = poly.mVerticesIdxArray[0];
    proj_pt = this.mPoints3D[vidx1].mProjectedPosition;
    pixel_pos = samToPixelCoord(canvas, proj_pt.x, proj_pt.y);

    // render filled interior first (if any
    if(poly.mIsFilled)
    {
        ctx.fillStyle = this.fComputeFillColorFor3DPolygon(poly);
        ctx.beginPath();
        ctx.moveTo(pixel_pos.x, pixel_pos.y);
        for(q=1; q < num_verts; q++)
        {
            vidx1 = poly.mVerticesIdxArray[q];
            proj_pt = this.mPoints3D[vidx1].mProjectedPosition;
            pixel_pos = samToPixelCoord(canvas, proj_pt.x, proj_pt.y);
            ctx.lineTo(pixel_pos.x, pixel_pos.y);
        }
        ctx.closePath();
        ctx.fill();
    }

    // render the lines around the polygon with line width dependent on depth (Z): the closer the wider lines
    if(poly.mMinLineWidth >= 0.0 && poly.mMaxLineWidth >= 0)
    {
        ctx.strokeStyle = poly.mColor;
        for(q=0; q < num_verts; q++)
        {
            if((q < poly.mEdgeBooleans.length && poly.mEdgeBooleans[q]) || q >=poly.mEdgeBooleans.length)
            {
                vidx1  = poly.mVerticesIdxArray[q];
                vidx2 = poly.mVerticesIdxArray[(q+1) % num_verts];
                z1    = this.mPoints3D[vidx1].mEyeSpacePosition.z;
                z2    = this.mPoints3D[vidx2].mEyeSpacePosition.z;
                t     = (maxZ - (z1+z2)*0.5) / (maxZ - minZ);
                ctx.lineWidth = (poly.mMaxLineWidth + t * (poly.mMinLineWidth - poly.mMaxLineWidth)) * gPointScale;
                ctx.beginPath();
                proj_pt = this.mPoints3D[vidx1].mProjectedPosition;
                pixel_pos = samToPixelCoord(canvas, proj_pt.x, proj_pt.y);
                ctx.moveTo(pixel_pos.x, pixel_pos.y);
                proj_pt = this.mPoints3D[vidx2].mProjectedPosition;
                pixel_pos = samToPixelCoord(canvas, proj_pt.x, proj_pt.y);
                ctx.lineTo(pixel_pos.x, pixel_pos.y);
                ctx.stroke();           // TODO: can be moved out of the loop
            }
        }
    }
};

SamIllustration3DObj.prototype.fComputeDepth3DSimpleCircle = function(obj_idx)
{
    var circ3D = this.mObjects[obj_idx];
    var idx = circ3D.mCenterIdx;
    this.mObjects[obj_idx].mAverageDepth = this.mPoints3D[idx].mEyeSpacePosition.z;
};

SamIllustration3DObj.prototype.fRender3DSimpleCircle = function(ctx, circleidx)
{
    var circle = this.mObjects[circleidx];
    var canvas = this.mParentCanvas;
    var proj_pt = this.mPoints3D[circle.mCenterIdx].mProjectedPosition;
    samRenderCircle(canvas, ctx, proj_pt.x, proj_pt.y, circle.mRadius, circle.mLineWidth, circle.mColor, circle.mFillColor, circle.mIsFilled);
};

SamIllustration3DObj.prototype.fRender3DBlackPixel = function(ctx, blackpixelidx)
{
    var blackpixel = this.mObjects[blackpixelidx];
    var canvas = this.mParentCanvas;
    var proj_pt = this.mPoints3D[blackpixel.mCenterIdx].mProjectedPosition;

    samRenderBlackPixel(canvas, ctx, proj_pt.x, proj_pt.y);
};

// If the last variable useLeft is true we should use the coordinates projected for the left view.
SamIllustration3DObj.prototype.fRender3DSimpleCircleColor = function(ctx, circleidx, col, colFill, useLeft)
{
    var circle = this.mObjects[circleidx];
    var canvas = this.mParentCanvas;
    var proj_pt;
    if(useLeft)
    	proj_pt = this.mPoints3D[circle.mCenterIdx].mProjectedPositionLeft;
    else
	    proj_pt = this.mPoints3D[circle.mCenterIdx].mProjectedPosition;

    samRenderCircle(canvas, ctx, proj_pt.x, proj_pt.y, circle.mRadius, circle.mLineWidth, col, colFill, circle.mIsFilled);
};


SamIllustration3DObj.prototype.fRender3DSimpleCircleLeft = function(ctx, circleidx)
{
    this.fRender3DSimpleCircleColor(ctx, circleidx, "rgba(0,0,0,1.0)", "rgba(0,0,0,1.0)", true);
};

SamIllustration3DObj.prototype.fRender3DSimpleCircleRight = function(ctx, circleidx)
{
    this.fRender3DSimpleCircleColor(ctx, circleidx, "rgba(15,0,0,1.0)", "rgba(15,0,0,1.0)", false);
};


SamIllustration3DObj.prototype.fRender3DCircle = function(ctx, circleidx)
{
    // get transform stuff....
    var camera = this.fGetCurrentCamera();
    var nearplane = camera.fGetNearPlane();
    var xform = camera.fGetObjectToEyeSpaceTransform();
    var Tx = xform.translation.x;       // get translation vector
    var Ty = xform.translation.y;
    var Tz = xform.translation.z;
    var Sx = xform.side_vec.x;          // get side vector
    var Sy = xform.side_vec.y;
    var Sz = xform.side_vec.z;
    var Ux = xform.up_vec.x;            // get up vector
    var Uy = xform.up_vec.y;
    var Uz = xform.up_vec.z;
    var Bx = xform.backward_vec.x;      // get backward vector
    var By = xform.backward_vec.y;
    var Bz = xform.backward_vec.z;

    var canvas = this.mParentCanvas;
    var pixel_pos;
    var circle = this.mObjects[circleidx];
    var loop = circle.mNumVertices;
    if(loop < 2) return;

    // get the center of the circle
    var C = this.mPoints3D[circle.mCenterIdx];
    var Cx = this.fGet1DPointValue(C.mValueIdx1);
    var Cy = this.fGet1DPointValue(C.mValueIdx2);
    var Cz = this.fGet1DPointValue(C.mValueIdx3);
    // get the X-axis of the circle
    var X = this.mPoints3D[circle.mXAxisIdx];
    var Xx = this.fGet1DPointValue(X.mValueIdx1) * circle.mRadius;
    var Xy = this.fGet1DPointValue(X.mValueIdx2) * circle.mRadius;
    var Xz = this.fGet1DPointValue(X.mValueIdx3) * circle.mRadius;
    // get the Y-axis of the circle
    var Y = this.mPoints3D[circle.mYAxisIdx];
    var Yx = this.fGet1DPointValue(Y.mValueIdx1) * circle.mRadius;
    var Yy = this.fGet1DPointValue(Y.mValueIdx2) * circle.mRadius;
    var Yz = this.fGet1DPointValue(Y.mValueIdx3) * circle.mRadius;


    var angle = circle.mStartAngle;
    var delta = (circle.mEndAngle - circle.mStartAngle) / (loop-1);
    var x, y, z, px, py, pz;
    var cosalpha, sinalpha, inv_z;

    ctx.beginPath();
    for(var q=0; q<loop; q++)
    {
        cosalpha = Math.cos(angle);
        sinalpha = Math.sin(angle);
        // compute world coordinates of the circle...
        x = Cx + Xx*cosalpha + Yx*sinalpha;
        y = Cy + Xy*cosalpha + Yy*sinalpha;
        z = Cz + Xz*cosalpha + Yz*sinalpha;

        // then transform with camera xform
        x += Tx;
        y += Ty;
        z += Tz;
        // then rotate the frame
        px = Sx * x + Sy * y + Sz * z;
        py = Ux * x + Uy * y + Uz * z;
        pz = Bx * x + By * y + Bz * z;

        // then project
        if(pz != 0.0)        // avoid division by zero
        {
            inv_z = - nearplane / pz;
            px = px * inv_z;
            py = py * inv_z;
        }
        pixel_pos = samToPixelCoord(canvas, px, py);

        if(q == 0) ctx.moveTo(pixel_pos.x, pixel_pos.y);
        else       ctx.lineTo(pixel_pos.x, pixel_pos.y);

        angle += delta;
    }
    if(circle.mIsFilled)
    {
        ctx.fillStyle   = circle.mFillColor;
        ctx.fill();
    }
    if(circle.mLineWidth > 0.0)
    {
        ctx.strokeStyle = circle.mColor;
        ctx.lineWidth = circle.mLineWidth * gPointScale;
        ctx.stroke();
    }
};


// fAdd3DText(): add text to be rendered on canvas, can print out 1D point as well -- uses default font
// args:    center_point_idx: index to the 3D point that the text should be positioned around
//          text_point_idx: index to 3D point used for positioning text when wrt_to_text_point is used.
//          array_of_text_and_numbers: an array, which can be mixed with text and integers. For integers, the corresponding 1D point will be printed
//          num_decimals: number of decimals for the 1D points to be printed
//          align_text_X: how to align text horizontally
//          aligt_text_Y: how to align text vertically
SamIllustration3DObj.prototype.fAdd3DText = function(center_point_idx, text_point_idx, color, array_of_text_and_numbers, num_decimals, align_text_X, align_text_Y)
{
    var text;
    text = {};
    text.mObjectType = SAM_OBJECT_TYPE_3D_TEXT;        // indicating that this is a piece of 3D text
    text.mIsAnimated = false;
    text.mVisibilityBooleans = [];                     // this one is for simple on/off animation
    text.mColor = color;
    // and here comes the text specific variables
    text.mCenterIdx = center_point_idx;
    text.mTextIdx = text_point_idx;                 // This is used for positioning text when wrt_to_text_point is used.
    text.mArrayOfTextAndNumbers = array_of_text_and_numbers;
    text.mNumDecimals = num_decimals;
    text.mAlignTextX = align_text_X;
    text.mAlignTextY = align_text_Y;
    text.mPrintOutOperation = false;
    text.mFont = gScaledFont;
    text.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(text);
    return this.mObjects.length-1;
};

// fAddBold3DText(): same as fAdd3DText, but with bold font.
SamIllustration3DObj.prototype.fAddBold3DText = function(center_point_idx, text_point_idx, color, array_of_text_and_numbers, num_decimals, align_text_X, align_text_Y)
{
    var idx = this.fAdd3DText(center_point_idx, text_point_idx, color, array_of_text_and_numbers, num_decimals, align_text_X, align_text_Y);
    this.mObjects[idx].mFont = "bold " + gScaledFont;              // bold font
    return idx;
};

// fAddItalic3DText(): same as fAdd3DText, but with italic font.
SamIllustration3DObj.prototype.fAddItalic3DText = function(center_point_idx, text_point_idx, color, array_of_text_and_numbers, num_decimals, align_text_X, align_text_Y)
{
    var idx = this.fAdd3DText(center_point_idx, text_point_idx, color, array_of_text_and_numbers, num_decimals, align_text_X, align_text_Y);
    this.mObjects[idx].mFont = "italic " + gScaledFont;          // italic font
    return idx;
};

SamIllustration3DObj.prototype.fUpdate1of3DInteractionPoint = function(value1Didx, new_value)
{
    var idx;
    var value1D = this.mValues1D[value1Didx];
    if(value1D.mCanMove)
    {
        if(value1D.mIsFunctionOfTwo1DPoints)
        {
            var prev_coord = this.fGet1DPointValue(value1Didx);
            var diff = new_value - prev_coord;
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
                    idx = this.getValueIndex(p1);
                    p2.mValue[idx] += diff;
                }
            }
        }
        else
        {
            idx = this.getValueIndex(value1D);
            value1D.mValue[idx] = new_value;
        }
    }
};

SamIllustration3DObj.prototype.fUpdate3DInteractionPoint = function(paperposX, paperposY, point3Didx)
{
    var p3d = this.mPoints3D[point3Didx];       // get the 3D point that we want to update...
    var camera = this.fGetCurrentCamera();
    var nearplane = camera.fGetNearPlane();
    var xform = camera.fGetObjectToEyeSpaceTransform();
    var Tx = xform.translation.x;       // get translation vector
    var Ty = xform.translation.y;
    var Tz = xform.translation.z;
    var Sx = xform.side_vec.x;          // get side vector
    var Sy = xform.side_vec.y;
    var Sz = xform.side_vec.z;
    var Ux = xform.up_vec.x;            // get up vector
    var Uy = xform.up_vec.y;
    var Uz = xform.up_vec.z;
    var Bx = xform.backward_vec.x;      // get backward vector
    var By = xform.backward_vec.y;
    var Bz = xform.backward_vec.z;

    // use the previous eye space position Z, and use that Z to compute where paperposX/Y are at that Z
    var newEyeZ = p3d.mEyeSpacePosition.z;
    var newEyeX = - paperposX * newEyeZ / nearplane;
    var newEyeY = - paperposY * newEyeZ / nearplane;
    //console.log("new Eye: " + newEyeX + ", " + newEyeY + ", " + newEyeZ + ")");

    // now apply inverse transform: transform frame with transposed matrix
    var vx, vy, vz;
    vx = Sx * newEyeX + Ux * newEyeY + Bx * newEyeZ;
    vy = Sy * newEyeX + Uy * newEyeY + By * newEyeZ;
    vz = Sz * newEyeX + Uz * newEyeY + Bz * newEyeZ;
    //console.log("V after rotation:" + vx + ", " + vy + ", " + vz + ")");

    // negative translation
    vx -= Tx;
    vy -= Ty;
    vz -= Tz;
    //console.log("V after translation" + vx + ", " + vy + ", " + vz + ")");

    this.fUpdate1of3DInteractionPoint(p3d.mValueIdx1, vx);
    this.fUpdate1of3DInteractionPoint(p3d.mValueIdx2, vy);
    this.fUpdate1of3DInteractionPoint(p3d.mValueIdx3, vz);
};

SamIllustration3DObj.prototype.fCreateTextOffsetPoint3D = function(from3Dpoint_idx, to3Dpoint_idx, factor)
{
    // create the point that is needed for text offset
    var from = this.mPoints3D[from3Dpoint_idx];
    var to   = this.mPoints3D[to3Dpoint_idx];
    // compute mean of point
    var dx = this.fAddFunctionOfTwo1DPoints(to.mValueIdx1, from.mValueIdx1, SAM_FUNC_SUB, false);       // x2-x1
    var dy = this.fAddFunctionOfTwo1DPoints(to.mValueIdx2, from.mValueIdx2, SAM_FUNC_SUB, false);       // y2-y1
    var dz = this.fAddFunctionOfTwo1DPoints(to.mValueIdx3, from.mValueIdx3, SAM_FUNC_SUB, false);       // z2-z1
    var factor_idx = this.fAdd1DPoint(factor, false);
    var fdx = this.fAddFunctionOfTwo1DPoints(dx, factor_idx, SAM_FUNC_MUL, false);                          // factor * (x2-x1)
    var fdy = this.fAddFunctionOfTwo1DPoints(dy, factor_idx, SAM_FUNC_MUL, false);                          // factor * (y2-y1)
    var fdz = this.fAddFunctionOfTwo1DPoints(dz, factor_idx, SAM_FUNC_MUL, false);                          // factor * (z2-z1)
    var X = this.fAddFunctionOfTwo1DPoints(from.mValueIdx1, fdx, SAM_FUNC_ADD, false);
    var Y = this.fAddFunctionOfTwo1DPoints(from.mValueIdx2, fdy, SAM_FUNC_ADD, false);
    var Z = this.fAddFunctionOfTwo1DPoints(from.mValueIdx3, fdz, SAM_FUNC_ADD, false);
    return this.fAdd3DPoint(X, Y, Z);
};

/**
 * fCreateLengthOf3DVector() -- creates the length of a 3D vector
 * @param x_idx  -- index to the x-coordinate
 * @param y_idx  -- index to the y-coordinate
 * @param z_idx  -- index to the z-coordinate
 * @return an index to the length of the vector (x,y,z)
 */
SamIllustration3DObj.prototype.fCreateLengthOf3DVector = function(x_idx, y_idx, z_idx)
{
    var x2    = this.fAddFunctionOfTwo1DPoints(x_idx, x_idx, SAM_FUNC_MUL, false);
    var y2    = this.fAddFunctionOfTwo1DPoints(y_idx, y_idx, SAM_FUNC_MUL, false);
    var z2    = this.fAddFunctionOfTwo1DPoints(z_idx, z_idx, SAM_FUNC_MUL, false);
    var x2_y2 = this.fAddFunctionOfTwo1DPoints(x2, y2, SAM_FUNC_ADD, false);
    var len2  = this.fAddFunctionOfTwo1DPoints(x2_y2, z2, SAM_FUNC_ADD, false);
    return this.fAddFunctionOfTwo1DPoints(len2, len2, SAM_FUNC_SQRT, false);
};

/**
 * fCreateNormalized3DVectorIdx() -- creates a normalized vector
 * @param x_idx  -- index to the x-coordinate
 * @param y_idx  -- index to the y-coordinate
 * @param z_idx  -- index to the z-coordinate
 * @return {Object} -- two indices to the normalized x, y and z coordinates
 */
SamIllustration3DObj.prototype.fCreateNormalized3DVectorIdx = function(x_idx, y_idx, z_idx)
{
    var len = this.fCreateLengthOf3DVector(x_idx, y_idx, z_idx);
    var normalized_x = this.fAddFunctionOfTwo1DPoints(x_idx, len, SAM_FUNC_DIV, false);      // normalized x
    var normalized_y = this.fAddFunctionOfTwo1DPoints(y_idx, len, SAM_FUNC_DIV, false);      // normalized y
    var normalized_z = this.fAddFunctionOfTwo1DPoints(z_idx, len, SAM_FUNC_DIV, false);      // normalized z
    return {x_idx:normalized_x, y_idx:normalized_y, z_idx:normalized_z};
};


SamIllustration3DObj.prototype.fCreateNormalized3DVector = function(v_3D_idx)
{
    var V = this.fGet1DIndicesFrom3DPoint(v_3D_idx);
    var len = this.fCreateLengthOf3DVector(V.x, V.y, V.z);
    var normalized_x = this.fAddFunctionOfTwo1DPoints(V.x, len, SAM_FUNC_DIV, false);      // normalized x
    var normalized_y = this.fAddFunctionOfTwo1DPoints(V.y, len, SAM_FUNC_DIV, false);      // normalized y
    var normalized_z = this.fAddFunctionOfTwo1DPoints(V.z, len, SAM_FUNC_DIV, false);      // normalized z
    return this.fAdd3DPoint(normalized_x, normalized_y, normalized_z);
};

SamIllustration3DObj.prototype.fCreateMult3Numbers =function(idx1, idx2, idx3)
{
    var t = this.fAddFunctionOfTwo1DPoints(idx1, idx2, SAM_FUNC_MUL, false);
    return this.fAddFunctionOfTwo1DPoints(t, idx3, SAM_FUNC_MUL, false);
};

SamIllustration3DObj.prototype.fCreateAdd3Numbers =function(idx1, idx2, idx3)
{
    var t = this.fAddFunctionOfTwo1DPoints(idx1, idx2, SAM_FUNC_ADD, false);
    return this.fAddFunctionOfTwo1DPoints(t, idx3, SAM_FUNC_ADD, false);
};

SamIllustration3DObj.prototype.fCreate3DMatrix = function(in00, in01, in02, in10, in11, in12, in20, in21, in22)
{
   return {m00:in00, m01:in01, m02:in02, // return the indices to nine variables making up a matrix
           m10:in10, m11:in11, m12:in12, 
           m20:in20, m21:in21, m22:in22};
};

SamIllustration3DObj.prototype.fMultiplyMatrixByVector3D = function(matrix, v_3D_idx)
{
    // output is x, y, z
    var V = this.fGet1DIndicesFrom3DPoint(v_3D_idx);
    var t11 = this.fAddFunctionOfTwo1DPoints(matrix.m00, V.x, SAM_FUNC_MUL, false);
    var t12 = this.fAddFunctionOfTwo1DPoints(matrix.m01, V.y, SAM_FUNC_MUL, false);
    var t13 = this.fAddFunctionOfTwo1DPoints(matrix.m02, V.z, SAM_FUNC_MUL, false);
    var x  = this.fCreateAdd3Numbers(t11, t12, t13);

    var t21 = this.fAddFunctionOfTwo1DPoints(matrix.m10, V.x, SAM_FUNC_MUL, false);
    var t22 = this.fAddFunctionOfTwo1DPoints(matrix.m11, V.y, SAM_FUNC_MUL, false);
    var t23 = this.fAddFunctionOfTwo1DPoints(matrix.m12, V.z, SAM_FUNC_MUL, false);
    var y  = this.fCreateAdd3Numbers(t21, t22, t23);

    var t31 = this.fAddFunctionOfTwo1DPoints(matrix.m20, V.x, SAM_FUNC_MUL, false);
    var t32 = this.fAddFunctionOfTwo1DPoints(matrix.m21, V.y, SAM_FUNC_MUL, false);
    var t33 = this.fAddFunctionOfTwo1DPoints(matrix.m22, V.z, SAM_FUNC_MUL, false);
    var z  = this.fCreateAdd3Numbers(t31, t32, t33);

    return this.fAdd3DPoint(x, y, z);
};

SamIllustration3DObj.prototype.fMultiplyVectorByMatrix3D = function(v_3D_idx, matrix)
{
    // output is x, y, z
    var V = this.fGet1DIndicesFrom3DPoint(v_3D_idx);
    var t11 = this.fAddFunctionOfTwo1DPoints(matrix.m00, V.x, SAM_FUNC_MUL, false);
    var t12 = this.fAddFunctionOfTwo1DPoints(matrix.m10, V.y, SAM_FUNC_MUL, false);
    var t13 = this.fAddFunctionOfTwo1DPoints(matrix.m20, V.z, SAM_FUNC_MUL, false);
    var x  = this.fCreateAdd3Numbers(t11, t12, t13);

    var t21 = this.fAddFunctionOfTwo1DPoints(matrix.m01, V.x, SAM_FUNC_MUL, false);
    var t22 = this.fAddFunctionOfTwo1DPoints(matrix.m11, V.y, SAM_FUNC_MUL, false);
    var t23 = this.fAddFunctionOfTwo1DPoints(matrix.m21, V.z, SAM_FUNC_MUL, false);
    var y  = this.fCreateAdd3Numbers(t21, t22, t23);

    var t31 = this.fAddFunctionOfTwo1DPoints(matrix.m02, V.x, SAM_FUNC_MUL, false);
    var t32 = this.fAddFunctionOfTwo1DPoints(matrix.m12, V.y, SAM_FUNC_MUL, false);
    var t33 = this.fAddFunctionOfTwo1DPoints(matrix.m22, V.z, SAM_FUNC_MUL, false);
    var z  = this.fCreateAdd3Numbers(t31, t32, t33);

    return this.fAdd3DPoint(x, y, z);
};


// M is the matrix, example:
//    var M = { m00: a1_coords.x, m01: a2_coords.x, m02: a3_coords.x,
//              m10: a1_coords.y, m11: a2_coords.y, m12: a3_coords.y,
//              m20: a1_coords.z, m21: a2_coords.z, m22: a3_coords.z};
SamIllustration3DObj.prototype.fCreate3DDeterminant = function(M)
{
    var p0 = this.fCreateMult3Numbers(M.m00, M.m11, M.m22);
    var p1 = this.fCreateMult3Numbers(M.m01, M.m12, M.m20);
    var p2 = this.fCreateMult3Numbers(M.m02, M.m10, M.m21);

    var m0 = this.fCreateMult3Numbers(M.m02, M.m11, M.m20);
    var m1 = this.fCreateMult3Numbers(M.m01, M.m10, M.m22);
    var m2 = this.fCreateMult3Numbers(M.m00, M.m12, M.m21);

    var pm0 = this.fAddFunctionOfTwo1DPoints(p0, m0, SAM_FUNC_SUB, false);
    var pm1 = this.fAddFunctionOfTwo1DPoints(p1, m1, SAM_FUNC_SUB, false);
    var pm2 = this.fAddFunctionOfTwo1DPoints(p2, m2, SAM_FUNC_SUB, false);

    var d   = this.fAddFunctionOfTwo1DPoints(pm0, pm1, SAM_FUNC_ADD, false);
    return this.fAddFunctionOfTwo1DPoints(d, pm2, SAM_FUNC_ADD, false);
};


// M is the matrix: m00, m01, m02, m10, m11, m12, m20, m21, m22
// see fCreate3DDeterminant() for info on how M is constructed
// vec is a vector (x, y, z)
// the result is a vector (x,y,z)
SamIllustration3DObj.prototype.fCreate3DCramersRuleSolution = function(M, vec)
{
    var det  = this.fCreate3DDeterminant(M);
    var idet = this.fAddFunctionOfTwo1DPoints(CONST_ONE, det, SAM_FUNC_DIV, false);

    //
    var Mx = { m00: vec.x, m01: M.m01, m02: M.m02,
               m10: vec.y, m11: M.m11, m12: M.m12,
               m20: vec.z, m21: M.m21, m22: M.m22};

    var My = { m00: M.m00, m01: vec.x, m02: M.m02,
               m10: M.m10, m11: vec.y, m12: M.m12,
               m20: M.m20, m21: vec.z, m22: M.m22};

    var Mz = { m00: M.m00, m01: M.m01, m02: vec.x,
               m10: M.m10, m11: M.m11, m12: vec.y,
               m20: M.m20, m21: M.m21, m22: vec.z};

    var Mx_det = this.fCreate3DDeterminant(Mx);
    var My_det = this.fCreate3DDeterminant(My);
    var Mz_det = this.fCreate3DDeterminant(Mz);
    var X_result  = this.fAddFunctionOfTwo1DPoints(idet, Mx_det, SAM_FUNC_MUL, false);
    var Y_result  = this.fAddFunctionOfTwo1DPoints(idet, My_det, SAM_FUNC_MUL, false);
    var Z_result  = this.fAddFunctionOfTwo1DPoints(idet, Mz_det, SAM_FUNC_MUL, false);

    return {x:X_result, y:Y_result, z:Z_result};    // return the indices to three variables making up the vector
};


SamIllustration3DObj.prototype.fAdd3DVectors = function(u_3D_idx, v_3D_idx, moveable)
{
    var U = this.fGet1DIndicesFrom3DPoint(u_3D_idx);
    var V = this.fGet1DIndicesFrom3DPoint(v_3D_idx);
    var uvx = this.fAddFunctionOfTwo1DPoints(U.x, V.x, SAM_FUNC_ADD, moveable);
    var uvy = this.fAddFunctionOfTwo1DPoints(U.y, V.y, SAM_FUNC_ADD, moveable);
    var uvz = this.fAddFunctionOfTwo1DPoints(U.z, V.z, SAM_FUNC_ADD, moveable);
    return this.fAdd3DPoint(uvx, uvy, uvz);
};

SamIllustration3DObj.prototype.fSub3DVectors = function(u_3D_idx, v_3D_idx, moveable)
{
    var U = this.fGet1DIndicesFrom3DPoint(u_3D_idx);
    var V = this.fGet1DIndicesFrom3DPoint(v_3D_idx);
    var uvx = this.fAddFunctionOfTwo1DPoints(U.x, V.x, SAM_FUNC_SUB, moveable);
    var uvy = this.fAddFunctionOfTwo1DPoints(U.y, V.y, SAM_FUNC_SUB, moveable);
    var uvz = this.fAddFunctionOfTwo1DPoints(U.z, V.z, SAM_FUNC_SUB, moveable);
    return this.fAdd3DPoint(uvx, uvy, uvz);
};

SamIllustration3DObj.prototype.fCreate3DDotProduct = function(u_3D_idx, v_3D_idx)
{
    var U = this.fGet1DIndicesFrom3DPoint(u_3D_idx);
    var V = this.fGet1DIndicesFrom3DPoint(v_3D_idx);
    var uvx = this.fAddFunctionOfTwo1DPoints(U.x, V.x, SAM_FUNC_MUL, false);
    var uvy = this.fAddFunctionOfTwo1DPoints(U.y, V.y, SAM_FUNC_MUL, false);
    var uvz = this.fAddFunctionOfTwo1DPoints(U.z, V.z, SAM_FUNC_MUL, false);
    var xy = this.fAddFunctionOfTwo1DPoints(uvx, uvy, SAM_FUNC_ADD, false);
    return this.fAddFunctionOfTwo1DPoints(xy, uvz, SAM_FUNC_ADD, false);
};

SamIllustration3DObj.prototype.fScalar3DMult = function(u_3D_idx, factor_1D_idx, moveable)
{
    var U = this.fGet1DIndicesFrom3DPoint(u_3D_idx);
    var ufx = this.fAddFunctionOfTwo1DPoints(U.x, factor_1D_idx, SAM_FUNC_MUL, moveable);
    var ufy = this.fAddFunctionOfTwo1DPoints(U.y, factor_1D_idx, SAM_FUNC_MUL, moveable);
    var ufz = this.fAddFunctionOfTwo1DPoints(U.z, factor_1D_idx, SAM_FUNC_MUL, moveable);
    return this.fAdd3DPoint(ufx, ufy, ufz);
};

/**
 * fCreateVectorProduct3DVector() -- create vector product in 3D
 * @param U3D_idx  -- index to first 3D vector
 * @param V3D_idx  -- index to second 3D vector
 * @return {Number} -- returns an index to 3D vector, which is the vector product
 */
SamIllustration3DObj.prototype.fCreateVectorProduct3DVector = function(U3D_idx, V3D_idx)
{
    var u_x = this.mPoints3D[U3D_idx].mValueIdx1;
    var u_y = this.mPoints3D[U3D_idx].mValueIdx2;
    var u_z = this.mPoints3D[U3D_idx].mValueIdx3;
    var v_x = this.mPoints3D[V3D_idx].mValueIdx1;
    var v_y = this.mPoints3D[V3D_idx].mValueIdx2;
    var v_z = this.mPoints3D[V3D_idx].mValueIdx3;

    // create x-component of vector product
    var uy_vz       = this.fAddFunctionOfTwo1DPoints(u_y, v_z, SAM_FUNC_MUL, false);
    var uz_vy       = this.fAddFunctionOfTwo1DPoints(u_z, v_y, SAM_FUNC_MUL, false);
    var uy_vz_uz_vy = this.fAddFunctionOfTwo1DPoints(uy_vz, uz_vy, SAM_FUNC_SUB, false);

    // create y-component of vector product
    var uz_vx       = this.fAddFunctionOfTwo1DPoints(u_z, v_x, SAM_FUNC_MUL, false);
    var ux_vz       = this.fAddFunctionOfTwo1DPoints(u_x, v_z, SAM_FUNC_MUL, false);
    var uz_vx_ux_vz = this.fAddFunctionOfTwo1DPoints(uz_vx, ux_vz, SAM_FUNC_SUB, false);

    // create z-component of vector product
    var ux_vy       = this.fAddFunctionOfTwo1DPoints(u_x, v_y, SAM_FUNC_MUL, false);
    var uy_vx       = this.fAddFunctionOfTwo1DPoints(u_y, v_x, SAM_FUNC_MUL, false);
    var ux_vy_uy_vx = this.fAddFunctionOfTwo1DPoints(ux_vy, uy_vx, SAM_FUNC_SUB, false);

    return this.fAdd3DPoint(uy_vz_uz_vy, uz_vx_ux_vz, ux_vy_uy_vx);
};

SamIllustration3DObj.prototype.fGet1DIndicesFrom3DPoint = function(P3D_idx)
{
    return {x:this.mPoints3D[P3D_idx].mValueIdx1, y:this.mPoints3D[P3D_idx].mValueIdx2, z:this.mPoints3D[P3D_idx].mValueIdx3};
};
// fCreate3DPointFromLineSegment(): helper function compute a point: p = p1 + radius * (p2-p1).normalized()
// args:
//      p1_idx    : starting point
//      p2_idx:   : ending point
//      radius    : the radius (or length) along the line segment p1 to p2

SamIllustration3DObj.prototype.fCreate3DPointFromLineSegment = function(p1_idx, p2_idx, radius)
{
    var p1_x_idx = this.mPoints3D[p1_idx].mValueIdx1;
    var p1_y_idx = this.mPoints3D[p1_idx].mValueIdx2;
    var p1_z_idx = this.mPoints3D[p1_idx].mValueIdx3;

    var p2_x_idx = this.mPoints3D[p2_idx].mValueIdx1;
    var p2_y_idx = this.mPoints3D[p2_idx].mValueIdx2;
    var p2_z_idx = this.mPoints3D[p2_idx].mValueIdx3;

    // compute p2x - p1x and p2y - p1y and p2x - p1z
    var p2_minus_p1_x_idx = this.fAddFunctionOfTwo1DPoints(p2_x_idx, p1_x_idx, SAM_FUNC_SUB, false);
    var p2_minus_p1_y_idx = this.fAddFunctionOfTwo1DPoints(p2_y_idx, p1_y_idx, SAM_FUNC_SUB, false);
    var p2_minus_p1_z_idx = this.fAddFunctionOfTwo1DPoints(p2_z_idx, p1_z_idx, SAM_FUNC_SUB, false);
    var p2p1_normalized = this.fCreateNormalized3DVectorIdx(p2_minus_p1_x_idx, p2_minus_p1_y_idx, p2_minus_p1_z_idx);

    var radius_idx = this.fAdd1DPoint(radius, false);
    var delta_x = this.fAddFunctionOfTwo1DPoints(p2p1_normalized.x_idx, radius_idx, SAM_FUNC_MUL, false);  // scale x by radius
    var delta_y = this.fAddFunctionOfTwo1DPoints(p2p1_normalized.y_idx, radius_idx, SAM_FUNC_MUL, false);  // scale y by radius
    var delta_z = this.fAddFunctionOfTwo1DPoints(p2p1_normalized.z_idx, radius_idx, SAM_FUNC_MUL, false);  // scale z by radius

    // compute p1 + delta
    var point_x_idx = this.fAddFunctionOfTwo1DPoints(p1_x_idx, delta_x, SAM_FUNC_ADD, false);
    var point_y_idx = this.fAddFunctionOfTwo1DPoints(p1_y_idx, delta_y, SAM_FUNC_ADD, false);
    var point_z_idx = this.fAddFunctionOfTwo1DPoints(p1_z_idx, delta_z, SAM_FUNC_ADD, false);
    return this.fAdd3DPoint(point_x_idx, point_y_idx, point_z_idx);
};


// fCreateRightAngle3DLines(): helper function to add right angle with a certain "radius"
// args:
//      center_idx : starting point
//      p1_idx     : one end point
//      p2_idx:    : the other end point
//      radius     : the radius (or size, or length) of the right angle sign
SamIllustration3DObj.prototype.fCreateRightAngle3DLines = function(center_idx, p1_idx, p2_idx, radius, color, linewidth)
{
    var c_x_idx = this.mPoints3D[center_idx].mValueIdx1;
    var c_y_idx = this.mPoints3D[center_idx].mValueIdx2;
    var c_z_idx = this.mPoints3D[center_idx].mValueIdx3;
    var RA1_3D_idx = this.fCreate3DPointFromLineSegment(center_idx, p1_idx, radius);
    var RA2_3D_idx = this.fCreate3DPointFromLineSegment(center_idx, p2_idx, radius);
    var RA1_x_idx = this.mPoints3D[RA1_3D_idx].mValueIdx1;
    var RA1_y_idx = this.mPoints3D[RA1_3D_idx].mValueIdx2;
    var RA1_z_idx = this.mPoints3D[RA1_3D_idx].mValueIdx3;
    var RA2_x_idx = this.mPoints3D[RA2_3D_idx].mValueIdx1;
    var RA2_y_idx = this.mPoints3D[RA2_3D_idx].mValueIdx2;
    var RA2_z_idx = this.mPoints3D[RA2_3D_idx].mValueIdx3;

    // RA1-C
    var RA1_minus_c_x_idx = this.fAddFunctionOfTwo1DPoints(RA1_x_idx, c_x_idx, SAM_FUNC_SUB, false);
    var RA1_minus_c_y_idx = this.fAddFunctionOfTwo1DPoints(RA1_y_idx, c_y_idx, SAM_FUNC_SUB, false);
    var RA1_minus_c_z_idx = this.fAddFunctionOfTwo1DPoints(RA1_z_idx, c_z_idx, SAM_FUNC_SUB, false);
    // RA2 + (RA1 - center)
    var RA_middle_x_idx = this.fAddFunctionOfTwo1DPoints(RA1_minus_c_x_idx, RA2_x_idx, SAM_FUNC_ADD, false);
    var RA_middle_y_idx = this.fAddFunctionOfTwo1DPoints(RA1_minus_c_y_idx, RA2_y_idx, SAM_FUNC_ADD, false);
    var RA_middle_z_idx = this.fAddFunctionOfTwo1DPoints(RA1_minus_c_z_idx, RA2_z_idx, SAM_FUNC_ADD, false);
    var RA_middle_idx = this.fAdd3DPoint(RA_middle_x_idx, RA_middle_y_idx, RA_middle_z_idx);

    var line1 = this.fAdd3DLine(RA1_3D_idx, RA_middle_idx, color, linewidth, false, false, 0,0);
    var line2 = this.fAdd3DLine(RA_middle_idx, RA2_3D_idx, color, linewidth, false, false, 0,0);
    var line3 = this.fAdd3DLine(RA2_3D_idx, center_idx, color, linewidth, false, false, 0,0);
    var line4 = this.fAdd3DLine(center_idx, RA1_3D_idx, color, linewidth, false, false, 0,0);
    return {line1:line1, line2:line2, line3:line3, line4:line4};
};


SamIllustration3DObj.prototype.fRenderAnimated3DLine = function(ctx, time, line_idx1, line_idx2, color)
{
    var camera = this.fGetCurrentCamera();
    var one_minus_t = 1.0 - time;
    var endpoints1 = this.fGet3DLineEndPoints(line_idx1);
    var endpoints2 = this.fGet3DLineEndPoints(line_idx2);

    var line1 = this.mObjects[line_idx1];
    var x0 = one_minus_t * endpoints1.x0 + time * endpoints2.x0;
    var y0 = one_minus_t * endpoints1.y0 + time * endpoints2.y0;
    var z0 = one_minus_t * endpoints1.z0 + time * endpoints2.z0;
    var x1 = one_minus_t * endpoints1.x1 + time * endpoints2.x1;
    var y1 = one_minus_t * endpoints1.y1 + time * endpoints2.y1;
    var z1 = one_minus_t * endpoints1.z1 + time * endpoints2.z1;
    var p0 = this.fTransformPointToScreenSpace(camera, x0, y0, z0);
    var p1 = this.fTransformPointToScreenSpace(camera, x1, y1, z1);
    samRenderLine(this.mParentCanvas, ctx, p0.x, p0.y, p1.x, p1.y, color,
        line1.mLineWidth, line1.mHasArrowHead, line1.mIsDashed, line1.mDashFill, line1.mDashSpace);
};


SamIllustration3DObj.prototype.fMoveCamera = function()
{
    var canvas = this.mParentCanvas;
    var samobj = canvas.mSamObj;
    var deltaX =  samobj.mPrevMouseCoordX - samobj.mMouseCoordX;
    var deltaY =  samobj.mPrevMouseCoordY - samobj.mMouseCoordY;
    var camera;
    if(this.mCameras.length != 0)           // if there is at least one 3D camera, then we can move it...
    {
        if(samobj.mRightMouseIsDown && (deltaX != 0 || deltaY!=0))
        {
            camera = this.fGetCurrentCamera();
            camera.fMoveCamera(deltaX*0.01, deltaY*0.01);
            // make sure we do not use this movement once more:
            samobj.mPrevMouseCoordX = samobj.mMouseCoordX;
            samobj.mPrevMouseCoordY = samobj.mMouseCoordY;
        }
        if(samobj.mRightMouseIsDown)
    	{
            // make sure to stop camera rotation
            samobj.mIsRotating = -1;
	    }

    	if(samobj.mIntroSpinTimer.mIsRunning)
	    {
            camera = this.fGetCurrentCamera();
	        var noll_till_ett = samobj.mIntroSpinTimer.fGetInterpolatedTime();
	        camera.fMoveCamera(-(1-noll_till_ett)*(3.1415/180),0);
	        this.fPostRedisplay(true);     // JAS: After camera icon is clicked, rotate frame
	    }
        else if(samobj.mIsRotating >= 0)
	    {

            camera = this.fGetCurrentCamera();
            camera.fMoveCamera(-(3.1415/180),0);
	        this.fPostRedisplay(true);     // JAS: After camera icon is clicked, rotate frame
	    }
    }
};

SamIllustration3DObj.prototype.fRenderAnimated3DEquation = function(anim_obj, obj1, obj2, t)
{
    var one_minus_t = 1.0 - t;
    var p1, p2;
    var wrt = {};
    // compute wrt to point.
    var anim_ref_pos = {};
    switch(obj1.mAlignmentType)             // assuming they have same alignment type, not much else to do...
    {
        case SAM_EQUATION_ALIGN_TYPE_NORMAL:
            // need to compute quadrant based on projected points (i.e,. in 2D)
            var from1 = this.fGet2DProjectedPoint(obj1.mFrom3DIdx);
            var to1   = this.fGet2DProjectedPoint(obj1.mTo3DIdx);
            var from2 = this.fGet2DProjectedPoint(obj2.mFrom3DIdx);
            var to2   = this.fGet2DProjectedPoint(obj2.mTo3DIdx);
            var to = {}, from = {};
            to.x = one_minus_t * to1.x + t * to2.x;
            to.y = one_minus_t * to1.y + t * to2.y;
            from.x = one_minus_t * from1.x + t * from2.x;
            from.y = one_minus_t * from1.y + t * from2.y;

            //to.x = to1.x;
            //to.y = to1.y;
            //from.x = from1.x;
            //from.y = from1.y;
            if(obj1.mQuadrant == 0)
            {
                wrt.x = to.y - from.y;
                wrt.y = from.x - to.x;
            }
            else if(obj1.mQuadrant == 1)
            {
                wrt.x = from.x - to.x;
                wrt.y = to.y - from.y;
            }
            else if(obj1.mQuadrant == 2)
            {
                wrt.x = from.y - to.y;
                wrt.y = to.x - from.x;
            }
            else if(obj1.mQuadrant == 3)
            {
                wrt.x = to.x - from.x;
                wrt.y = from.y - to.y;
            }
            else if(obj1.mQuadrant == 4)            // not really a quadrant any longer, but this one is useful!
            {
                wrt.x = to.x - from.x;
                wrt.y = to.y - from.y;
            }
            p1 = this.fGet2DProjectedPoint(obj1.mReferencePointIdx);
            p2 = this.fGet2DProjectedPoint(obj2.mReferencePointIdx);
            anim_ref_pos.x = one_minus_t * p1.x + t * p2.x;
            anim_ref_pos.y = one_minus_t * p1.y + t * p2.y;
        break;
        case SAM_EQUATION_ALIGN_TYPE_WRT_TWO_1D_INDICES:
            wrt.x = one_minus_t * this.fGet1DPointValue(obj1.mWrtToText1DIdx_X) + t * this.fGet1DPointValue(obj2.mWrtToText1DIdx_X);
            wrt.y = one_minus_t * this.fGet1DPointValue(obj1.mWrtToText1DIdx_Y) + t * this.fGet1DPointValue(obj2.mWrtToText1DIdx_Y);
            p1 = this.fGet2DProjectedPoint(obj1.mReferencePointIdx);
            p2 = this.fGet2DProjectedPoint(obj2.mReferencePointIdx);
            anim_ref_pos.x = one_minus_t * p1.x + t * p2.x;
            anim_ref_pos.y = one_minus_t * p1.y + t * p2.y;
        break;
        case SAM_EQUATION_ALIGN_TYPE_AT_VECTOR_END_POINT:
            var start1 = this.fGet2DProjectedPoint(obj1.mStart3DIdx);
            var end1 = this.fGet2DProjectedPoint(obj1.mEnd3DIdx);
            var start2 = this.fGet2DProjectedPoint(obj2.mStart3DIdx);
            var end2 = this.fGet2DProjectedPoint(obj2.mEnd3DIdx);
            var start = {}, end = {};
            start.x = one_minus_t * start1.x + t  * start2.x;
            start.y = one_minus_t * start1.y + t  * start2.y;
            end.x = one_minus_t * end1.x + t  * end2.x;
            end.y = one_minus_t * end1.y + t  * end2.y;
            wrt.x = end.x - start.x;
            wrt.y = end.y - start.y;
            anim_ref_pos.x = end.x;
            anim_ref_pos.y = end.y;
        break;
        case SAM_EQUATION_ALIGN_TYPE_WRT_LINE:
            this.fRenderAnimated3DEquationNoPop(anim_obj, obj1, obj2, t);
            return;
        break;
    }

    var canvas = this.mParentCanvas;
    var div_name = this.mParentCanvas.id + "_equation_" + anim_obj.mAnimatedEquationID + "_";
    var e = document.getElementById(div_name);
    e.style.display = '';           // Make visible first (otherwise we will not know how big it is).

    var pixel_position = samToPixelCoordEquations(canvas, anim_ref_pos.x, anim_ref_pos.y);
    var pixel_addon1 = this.fGet2DPoint(obj1.mPixelAddonIdx);
    var pixel_addon2 = this.fGet2DPoint(obj2.mPixelAddonIdx);
    var pixel_addon = {};
    pixel_addon.x = one_minus_t * pixel_addon1.x + t * pixel_addon2.x;
    pixel_addon.y = one_minus_t * pixel_addon1.y + t * pixel_addon2.y;

    pixel_position.x += pixel_addon.x;
    pixel_position.y -= pixel_addon.y;

    var offset = this.fComputeEquationOffset(e, obj1.mAlignTextX, obj1.mAlignTextY, wrt);
    pixel_position.x += offset.x;
    pixel_position.y += offset.y;

    // set position
    e.style.left = Math.round(pixel_position.x);
    e.style.top  = Math.round(pixel_position.y);
};

SamIllustration3DObj.prototype.fMultiplyMatrixByMatrix = function(matrixA, matrixB)
{
    var matrixResult;
    var rowsA = matrixA.length;
    var colsA = matrixA[0].length;
    var rowsB = matrixB.length;
    var colsB = matrixB[0].length;

    if(colsA != rowsB)
    {
        console.log("Error in fMultiplyMatrixByMatrix() -- matrices cannot not be multiplied due to incorrect sizes.");
        return
    }

    // allocate array for resulting matrix = A * B
    matrixResult = new Array(rowsA);
    for(var q = 0; q < rowsA; q++)
    {
        matrixResult[q] = new Array(colsB);
    }


    for(var row = 0; row < rowsA; row++)
    {
        for(var col = 0; col < colsA; col++)
        {
            var dotProductIdx;
            for(var i = 0; i < colsA; i++)      // colsA == rowsB
            {
                var prodIdx = this.fAddFunctionOfTwo1DPoints(matrixA[row][i], matrixB[i][col], SAM_FUNC_MUL, false);
                if(i != 0)
                {
                    dotProductIdx  = this.fAddFunctionOfTwo1DPoints(prodIdx, dotProductIdx, SAM_FUNC_ADD, false);
                }
                else
                {
                    dotProductIdx = prodIdx;
                }
            }
            matrixResult[row][col] = dotProductIdx;
        }
    }
    return matrixResult;
};

SamIllustration3DObj.prototype.fMultiplyMatrixByItsTranspose = function(matrixA)
{
    var matrixResult;
    var rowsA = matrixA.length;
    var colsA = matrixA[0].length;

    // allocate array for resulting matrix = A * B
    matrixResult = new Array(rowsA);
    for(var q = 0; q < rowsA; q++)
    {
        matrixResult[q] = new Array(rowsA);
    }

    for(var row = 0; row < rowsA; row++)
    {
        for(var col = 0; col < rowsA; col++)
        {
            var dotProductIdx;
            for(var i = 0; i < colsA; i++)      // colsA == rowsB
            {
                var prodIdx = this.fAddFunctionOfTwo1DPoints(matrixA[row][i], matrixA[col][i], SAM_FUNC_MUL, false);
                if(i != 0)
                {
                    dotProductIdx  = this.fAddFunctionOfTwo1DPoints(prodIdx, dotProductIdx, SAM_FUNC_ADD, false);
                }
                else
                {
                    dotProductIdx = prodIdx;
                }
            }
            matrixResult[row][col] = dotProductIdx;
        }
    }
    return matrixResult;
};

SamIllustration3DObj.prototype.fFindEigenValues2x2Matrix = function(matrix)
{
    if(matrix.length != 2 || matrix[0].length != 2)
    {
        console.log("Error in fFindEigenValues2x2Matrix() -- matrix is not 2x2.");
        return {lambda0:0.0, lambda1:0.0}
    }

    var tmp1 = this.fAddFunctionOfTwo1DPoints(matrix[0][0], matrix[1][1], SAM_FUNC_ADD, false);
    var b = this.fAddFunctionOfTwo1DPoints(CONST_ZERO,  tmp1, SAM_FUNC_SUB, false);                 // negate
    var tmp2 = this.fAddFunctionOfTwo1DPoints(matrix[0][0], matrix[1][1], SAM_FUNC_MUL, false);
    var tmp3 = this.fAddFunctionOfTwo1DPoints(matrix[1][0], matrix[0][1], SAM_FUNC_MUL, false);
    var c = this.fAddFunctionOfTwo1DPoints(tmp2, tmp3, SAM_FUNC_SUB, false);
    var b_half = this.fAddFunctionOfTwo1DPoints(b, CONST_HALF, SAM_FUNC_MUL, false);
    var minus_b_half = this.fAddFunctionOfTwo1DPoints(CONST_ZERO, b_half, SAM_FUNC_SUB, false);     // -b_half

    // lambda * lambda + 2 * b_half * lambda + c = 0
    var b_half2 = this.fAddFunctionOfTwo1DPoints(b_half, b_half, SAM_FUNC_MUL, false);
    var under_sqrt = this.fAddFunctionOfTwo1DPoints(b_half2, c, SAM_FUNC_SUB, false);
    var term = this.fAddFunctionOfTwo1DPoints(under_sqrt, under_sqrt, SAM_FUNC_SQRT, false);

    var lambda0 = this.fAddFunctionOfTwo1DPoints(minus_b_half, term, SAM_FUNC_ADD, false);
    var lambda1 = this.fAddFunctionOfTwo1DPoints(minus_b_half, term, SAM_FUNC_SUB, false);


    return {lambda0:lambda0, lambda1:lambda1};
};

SamIllustration3DObj.prototype.fFindEigenVectors2x2Matrix = function(matrix, lambdas)
{
    // (lambda*I - A)*v = 0
    // assume x=t
    // first row: (lambda - a_00)*t - a_01*yt=0
    // --> yt = (lambda - a_00)/a_01
    // eigenvector : (1*t, yt*t) and similar for the other lambda

    var tmp;
    tmp = this.fAddFunctionOfTwo1DPoints(lambdas.lambda0, matrix[0][0], SAM_FUNC_SUB, false);
    var y0_t = this.fAddFunctionOfTwo1DPoints(tmp, matrix[0][1], SAM_FUNC_DIV, false);


    tmp = this.fAddFunctionOfTwo1DPoints(lambdas.lambda1, matrix[0][0], SAM_FUNC_SUB, false);
    var y1_t = this.fAddFunctionOfTwo1DPoints(tmp, matrix[0][1], SAM_FUNC_DIV, false);

    return {eigenvec0x:CONST_ONE,  eigenvec0y:y0_t, eigenvec1x:CONST_ONE, eigenvec1y:y1_t};
};

// subtracts a column vector form each column in the matrix
SamIllustration3DObj.prototype.fMatrixSubVector = function(matrix, vector)
{
    var rows = matrix.length;
    var cols = matrix[0].length;
    var resultMatrix = new Array(rows);
    for(var q=0; q < rows; q++)
    {
        resultMatrix[q] = new Array(cols);
    }


    for(var row = 0; row < rows; row++)
    {
        for(var col = 0; col < cols; col++)
        {
            resultMatrix[row][col] = this.fAddFunctionOfTwo1DPoints(matrix[row][col], vector[row], SAM_FUNC_SUB, false);
        }
    }
    return resultMatrix;
};

SamIllustration3DObj.prototype.fComputeAverageVectorFromMatrix = function(matrix)
{
    var rows = matrix.length;
    var cols = matrix[0].length;

    var averageVector = new Array(rows);
    var numColsIdx = this.fAdd1DPoint(cols, false);

    for(var row = 0; row < rows; row++)
    {
        var sum;
        for(var col = 0; col < cols; col++)
        {
            if(col == 0)
            {
                sum = matrix[row][col];
            }
            else
            {
                sum = this.fAddFunctionOfTwo1DPoints(sum, matrix[row][col], SAM_FUNC_ADD, false);
            }
        }

        sum = this.fAddFunctionOfTwo1DPoints(sum, numColsIdx, SAM_FUNC_DIV, false);
        averageVector[row] = sum;
    }

    return averageVector;
};
