///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012-2013 Jacob Str�m and Tomas Akenine-M�ller
///////////////////////////////////////////////////////////////////////////////////////////////
// the SamCamera3DObj
// - a class for the 3D camera
// - SamIllustration3DObj uses this class, for example
///////////////////////////////////////////////////////////////////////////////////////////////

/**
 creates a new SamCameraObj (the constructor tag below indicates to WebStorm that it is a constructor)
 @constructor
 args:
    pos3D:      camera position (Vec3)
    up3D:       up vector (Vec3)
    lookat3D:   lookat position (Vec3)
    nearplane:  near plane (float)
 */

const CAMERA_ONLY_Y_ROTATION  = 0;
const CAMERA_ONLY_XY_ROTATION = 1;
const CAMERA_ALL_ROTATIONS    = 2;
const CAMERA_NO_MOVEMENT      = 3;

// "constructor" for SamCameraObj
function SamCameraObj(canvas,  pos3D, up3D, lookat3D, nearplane)
{
    this.mParentCanvas = canvas;
    this.mPosition  = pos3D;
    this.mUpVector  = up3D;
    this.mLookAt    = lookat3D;
    this.mNearPlane = nearplane;

    // for reset : stupid thing... could not get this to work in any other way....
    this.mOrigPosition = {};
    this.mOrigUpVector = {};
    this.mOrigLookAt   = {};
    this.mOrigPosition.x = pos3D.x;
    this.mOrigPosition.y = pos3D.y;
    this.mOrigPosition.z = pos3D.z;
    this.mOrigUpVector.x = up3D.x;
    this.mOrigUpVector.y = up3D.y;
    this.mOrigUpVector.z = up3D.z;
    this.mOrigLookAt.x   = lookat3D.x;
    this.mOrigLookAt.y   = lookat3D.y;
    this.mOrigLookAt.z   = lookat3D.z;

    // this means that the default is that you are NOT allowed to move the camera at all...
    this.mCameraRotationType = CAMERA_NO_MOVEMENT;      // the default allowed rotation...
    this.mCameraMinY = -100.0;                             // bogus default values
    this.mCameraMaxY = +100.0;

    //this.mPosition.print("pos");
    //this.mUpVector.print("up");
    //this.mLookAt.print("lookat");
}

/**
 * fReset();
 *      resets to the original camera position, lookat, and up vector
 */
SamCameraObj.prototype.fReset = function()
{
    this.mPosition.x = this.mOrigPosition.x;
    this.mPosition.y = this.mOrigPosition.y;
    this.mPosition.z = this.mOrigPosition.z;
    this.mUpVector.x = this.mOrigUpVector.x;
    this.mUpVector.y = this.mOrigUpVector.y;
    this.mUpVector.z = this.mOrigUpVector.z;
    this.mLookAt.x   = this.mOrigLookAt.x;
    this.mLookAt.y   = this.mOrigLookAt.y;
    this.mLookAt.z   = this.mOrigLookAt.z;
};

/**
 * fGetNearPlane() -- get the near plane of the camera
 * @return {*} -- return near plane
 */
SamCameraObj.prototype.fGetNearPlane = function()
{
    return this.mNearPlane;
};

/**
 * fGetObjectToEyeSpaceTransform()
 *      -- compute object to eye space transform consisting of a translation, and three vectors (making up a rotation)
 *      -- this is the standard (OpenGL) way to compute this matrix...
 * @return {Object}
 */
SamCameraObj.prototype.fGetObjectToEyeSpaceTransform = function()
{
    // TODO: this should perhaps be changed so that Vec3 is not used... because it allocates memory all the time...
    // TODO: which in the longer run activates the garbage collector.... ugh. Same for everyone that uses Vec2 and Vec3...
    var up_vec;
    var side_vec;
    var translation;
    var backward_vec = this.mPosition.sub(this.mLookAt);  // campos - lookat
    backward_vec.normalize();
    side_vec = this.mUpVector.cross(backward_vec);
    side_vec.normalize();
    up_vec = backward_vec.cross(side_vec);                  // recompute up vector -- it may not be exactly the up vector to start with...
    this.mUpVector.x = up_vec.x;
    this.mUpVector.y = up_vec.y;
    this.mUpVector.z = up_vec.z;

    translation = new Vec3(-this.mPosition.x, -this.mPosition.y, -this.mPosition.z);

    return {translation: translation, side_vec:side_vec, up_vec:up_vec, backward_vec:backward_vec};
};

SamCameraObj.prototype.fComputeCameraParameters = function()
{
    var params = this.fGetObjectToEyeSpaceTransform();
    // put the entire transform into the camera object
    this.mTx = params.translation.x;
    this.mTy = params.translation.y;
    this.mTz = params.translation.z;
    this.mSx = params.side_vec.x;
    this.mSy = params.side_vec.y;
    this.mSz = params.side_vec.z;
    this.mUx = params.up_vec.x;
    this.mUy = params.up_vec.y;
    this.mUz = params.up_vec.z;
    this.mBx = params.backward_vec.x;
    this.mBy = params.backward_vec.y;
    this.mBz = params.backward_vec.z;
};

SamCameraObj.prototype.fComputeRayTracerCameraParameters = function(canvas_width, canvas_height, nearplane_width, nearplane_height)
{
    var factor;
    var params = this.fGetObjectToEyeSpaceTransform();
    // put the entire transform into the camera object
    this.mTx = params.translation.x;
    this.mTy = params.translation.y;
    this.mTz = params.translation.z;
    this.mSx = params.side_vec.x;
    this.mSy = params.side_vec.y;
    this.mSz = params.side_vec.z;
    this.mUx = params.up_vec.x;
    this.mUy = params.up_vec.y;
    this.mUz = params.up_vec.z;
    this.mBx = params.backward_vec.x;
    this.mBy = params.backward_vec.y;
    this.mBz = params.backward_vec.z;
    // tracer-specific stuff
    // compute a vector that moves one pixel horizontally
    factor = nearplane_width * 0.5 / canvas_width;
    this.mSidePerPixelX = this.mSx * factor;
    this.mSidePerPixelY = this.mSy * factor;
    this.mSidePerPixelZ = this.mSz * factor;
    // compute a vector that moves one pixel vertically
    factor = nearplane_height * 0.5 / canvas_height;
    this.mUpPerPixelX = -this.mUx * factor;             // changing sign here, because y starts at the bottom in the image...
    this.mUpPerPixelY = -this.mUy * factor;
    this.mUpPerPixelZ = -this.mUz * factor;
    // compute the upper left corner of the screen... in a 3D position
    this.mUpperLeftScreenX = this.mPosition.x - this.mBx * this.mNearPlane - this.mSidePerPixelX*canvas_width*0.5 - this.mUpPerPixelX*canvas_height*0.5;
    this.mUpperLeftScreenY = this.mPosition.y - this.mBy * this.mNearPlane - this.mSidePerPixelY*canvas_width*0.5 - this.mUpPerPixelY*canvas_height*0.5;
    this.mUpperLeftScreenZ = this.mPosition.z - this.mBz * this.mNearPlane - this.mSidePerPixelZ*canvas_width*0.5 - this.mUpPerPixelZ*canvas_height*0.5;
};

// normalized ray direction
SamCameraObj.prototype.fGetRayDirection = function(pixel_x, pixel_y)
{
    // get position for the pixel in 3D
    var scrx =  this.mUpperLeftScreenX + this.mSidePerPixelX * pixel_x + this.mUpPerPixelX * pixel_y;
    var scry =  this.mUpperLeftScreenY + this.mSidePerPixelY * pixel_x + this.mUpPerPixelY * pixel_y;
    var scrz =  this.mUpperLeftScreenZ + this.mSidePerPixelZ * pixel_x + this.mUpPerPixelZ * pixel_y;
    // compute direction vector
    var x = scrx - this.mPosition.x;
    var y = scry - this.mPosition.y;
    var z = scrz - this.mPosition.z;
    // normalize vector
    var inv_len = 1.0 / Math.sqrt(x*x + y*y + z*z);
    x *= inv_len;
    y *= inv_len;
    z *= inv_len;
    return {x:x, y:y, z:z};
};

SamCameraObj.prototype.fCreateRotAxisMatrix = function(axis, radians)
{
    radians *= 0.5;
    var sinalpha = Math.sin(radians);
    var cosalpha = Math.cos(radians);
    // create quaternion
    var q0 = axis.x * sinalpha;
    var q1 = axis.y * sinalpha;
    var q2 = axis.z * sinalpha;
    var q3 = cosalpha;
    var Nq = q0*q0 + q1*q1 + q2*q2 + q3*q3;
    var s = (Nq > 0.0) ? (2.0 / Nq) : 0.0;
    var xs = q0*s,  ys = q1* s, zs = q2*s;
    var wx = q3*xs, wy = q3*ys, wz = q3*zs;
    var xx = q0*xs, xy = q0*ys, xz = q0*zs;
    var yy = q1*ys, yz = q1*zs, zz = q2*zs;
    var m00 = 1.0 - (yy + zz), m10 = xy - wz,         m20 = xz + wy;
    var m01 = xy + wz,         m11 = 1.0 - (xx + zz), m21 = yz - wx;
    var m02 = xz - wy,         m12 = yz + wx,         m22 = 1.0 - (xx + yy);

    //m00 = cosalpha;  m10 = 0.0; m20 = sinalpha;
    //m01 = 0;         m11 = 1.0; m21 = 0;
    //m02 = -sinalpha; m12 = 0.0; m22 = cosalpha;


    return { m00:m00, m10:m10, m20:m20,
             m01:m01, m11:m11, m21:m21,
             m02:m02, m12:m12, m22:m22 };

};

SamCameraObj.prototype.fMoveCameraXY = function(deltaXrad, deltaYrad)
{
    // first rotate around the up-axis
    var yaxis = {};
    yaxis.x = 0; yaxis.y = 1; yaxis.z = 0;
    var mtx = this.fCreateRotAxisMatrix(yaxis, deltaXrad);

    var px = this.mPosition.x - this.mLookAt.x;
    var py = this.mPosition.y - this.mLookAt.y;
    var pz = this.mPosition.z - this.mLookAt.z;

    // rotate P = (px, py, pz)
    var rx = mtx.m00 * px + mtx.m10 * py + mtx.m20 * pz;
    var ry = mtx.m01 * px + mtx.m11 * py + mtx.m21 * pz;
    var rz = mtx.m02 * px + mtx.m12 * py + mtx.m22 * pz;

    // rotate side vector
    var side = {};
    side.x = mtx.m00 * this.mSx + mtx.m10 * this.mSy + mtx.m20 * this.mSz;
    side.y = mtx.m01 * this.mSx + mtx.m11 * this.mSy + mtx.m21 * this.mSz;
    side.z = mtx.m02 * this.mSx + mtx.m12 * this.mSy + mtx.m22 * this.mSz;

    // now rotate around screen-space x-axis (but in world space)
    mtx = this.fCreateRotAxisMatrix(side, deltaYrad);

    var rrx = mtx.m00 * rx + mtx.m10 * ry + mtx.m20 * rz;
    var rry = mtx.m01 * rx + mtx.m11 * ry + mtx.m21 * rz;
    var rrz = mtx.m02 * rx + mtx.m12 * ry + mtx.m22 * rz;

   // final camera position
    var fx = rrx + this.mLookAt.x;
    var fy = rry + this.mLookAt.y;
    var fz = rrz + this.mLookAt.z;

    // are we allowed to update the camera Y position?
    if(this.mCameraMinY <= this.mCameraMaxY && (fy <= this.mCameraMinY || fy >= this.mCameraMaxY)) return;

    // removing this: we always want to have the same up vector, I think...
    // cross product to create new UP vector
    this.mUpVector.x = rry*side.z - rrz*side.y;
    this.mUpVector.y = rrz*side.x - rrx*side.z;
    this.mUpVector.z = rrx*side.y - rry*side.x;

    this.mPosition.x = fx;
    this.mPosition.y = fy;
    this.mPosition.z = fz;

};

SamCameraObj.prototype.fMoveCameraOnlyYRotation = function(deltaXrad)
{
    // first rotate around the up-axis
    var yaxis = {};
    yaxis.x = 0; yaxis.y = 1; yaxis.z = 0;
    var mtx = this.fCreateRotAxisMatrix(yaxis, deltaXrad);

    var px = this.mPosition.x - this.mLookAt.x;
    var py = this.mPosition.y - this.mLookAt.y;
    var pz = this.mPosition.z - this.mLookAt.z;

    // rotate P = (px, py, pz)
    var rx = mtx.m00 * px + mtx.m10 * py + mtx.m20 * pz;
    var ry = mtx.m01 * px + mtx.m11 * py + mtx.m21 * pz;
    var rz = mtx.m02 * px + mtx.m12 * py + mtx.m22 * pz;

    // rotate side vector
    var sx = mtx.m00 * this.mSx + mtx.m10 * this.mSy + mtx.m20 * this.mSz;
    var sy = mtx.m01 * this.mSx + mtx.m11 * this.mSy + mtx.m21 * this.mSz;
    var sz = mtx.m02 * this.mSx + mtx.m12 * this.mSy + mtx.m22 * this.mSz;

    // final camera position
    var fx = rx + this.mLookAt.x;
    var fy = ry + this.mLookAt.y;
    var fz = rz + this.mLookAt.z;

    // are we allowed to update the camera Y position?
    if(this.mCameraMinY <= this.mCameraMaxY && (fy <= this.mCameraMinY || fy >= this.mCameraMaxY)) return;

    // cross product to create new UP vector
    this.mUpVector.x = ry*sz - rz*sy;
    this.mUpVector.y = rz*sx - rx*sz;
    this.mUpVector.z = rx*sy - ry*sx;

    this.mPosition.x = fx;
    this.mPosition.y = fy;
    this.mPosition.z = fz;

};

SamCameraObj.prototype.fMoveCamera= function(deltaXrad, deltaYrad)
{
    if(this.mCameraRotationType == CAMERA_ALL_ROTATIONS) console.log("TBD: not yet implemented arbitrary rotation of camera...");
    else if(this.mCameraRotationType == CAMERA_ONLY_Y_ROTATION)  this.fMoveCameraOnlyYRotation(deltaXrad);
    else if(this.mCameraRotationType == CAMERA_ONLY_XY_ROTATION) this.fMoveCameraXY(deltaXrad, deltaYrad);
};

SamCameraObj.prototype.fSetCameraMovementType = function(cam_type)  // see constant: CAMERA_*
{
    this.mCameraRotationType = cam_type;
};

SamCameraObj.prototype.fSetLimitY = function(minval, maxval)
{
    this.mCameraMinY = minval;
    this.mCameraMaxY = maxval;
    if(minval == maxval) this.mCameraRotationType = CAMERA_ONLY_Y_ROTATION;
};

