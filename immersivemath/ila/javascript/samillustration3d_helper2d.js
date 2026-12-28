///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Str�m and Tomas Akenine-M�ller
///////////////////////////////////////////////////////////////////////////////////////////////
// samillustrator3d.js became too big, so the functions for SamIllustrator3DObj continues
// in this file -- trying to concentrate the 2D stuff into this file....
///////////////////////////////////////////////////////////////////////////////////////////////

SamIllustration3DObj.prototype.fAdd2DPolygon = function(array_of_2D_idxs, linewidth, linecolor, fillcolor, bIsFilled)
{
    var poly;
    poly = {};
    poly.mObjectType = SAM_OBJECT_TYPE_2D_POLYGON;      // indicating that this is a 2D polygon!
    poly.mIsAnimated = false;
    poly.mVisibilityBooleans = [];                      // this one is for simple on/off animation
    poly.mColor = linecolor;                            // line color
    poly.mFillColor = fillcolor;                        // fill color
    poly.mLineWidth = linewidth;
    poly.mIsFilled = bIsFilled;
    // and here comes the polygon specific variables
    poly.mVerticesIdxArray = array_of_2D_idxs;
    poly.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(poly);
    return this.mObjects.length-1;
};

SamIllustration3DObj.prototype.fAddImage = function(filename_string, pos2D_idx, width_in_percentage_of_canvas, height_in_percentage_of_canvas)
{
    var img;
    img = {};
    img.mObjectType = SAM_OBJECT_TYPE_IMAGE;
    img.mIsAnimated = false;
    img.mVisibilityBooleans = [];                       // this one is for simple on/off animation
    img.mFileName = filename_string;
    img.mPosition2DIdx =  pos2D_idx;
    img.mWidthInPercentageOfCanvas = width_in_percentage_of_canvas;
    img.mHeightInPercentageOfCanvas = height_in_percentage_of_canvas;
    var imgObj = new Image();                           // create HTML5 image object
    img.mImageObject = imgObj;
    imgObj.src = img.mFileName;                         // make sure it gets loaded....
    img.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(img);
    return this.mObjects.length-1;
};

SamIllustration3DObj.prototype.fAddTransformedImage = function(src_img_idx, matrix, pos2D_idx, width_in_percentage_of_canvas, height_in_percentage_of_canvas)
{
    var img;
    img = {};
    img.mObjectType = SAM_OBJECT_TYPE_TRANSFORMED_IMAGE;
    img.mIsAnimated = false;
    img.mVisibilityBooleans = [];                       // this one is for simple on/off animation
    img.mSourceImageIndex1 = src_img_idx;
    img.mPosition2DIdx =  pos2D_idx;
    img.mMatrix = matrix;
    img.mWidthInPercentageOfCanvas = width_in_percentage_of_canvas;
    img.mHeightInPercentageOfCanvas = height_in_percentage_of_canvas;
    // img.mImageObject is not initialized here, because it will be when the source image has been loaded, so they get the same size
    // see fRenderTransformedImage
    img.mSortThisInDepth = true;               // This is a bit misleading; only if we activate 3D sorting does this variable come into play.
    this.mObjects.push(img);
    return this.mObjects.length-1;
};

SamIllustration3DObj.prototype.fAddLinearCombinationOfImages = function(src_img_idx1, src_img_idx2, minmax_img2, src_img_idx3, minmax_img3, weight1, weight2, weight3,
    pos2D_idx, width_in_percentage_of_canvas, height_in_percentage_of_canvas)
{
    var img;
    img = {};
    img.mObjectType = SAM_OBJECT_LINEAR_COMBINATION_OF_IMAGES;
    img.mIsAnimated = false;
    img.mVisibilityBooleans = [];                       // this one is for simple on/off animation
    img.mSourceImageIndex1 = src_img_idx1;
    img.mSourceImageIndex2 = src_img_idx2;
    img.mSourceImageIndex3 = src_img_idx3;
    img.mImageWeightsIndices = [weight1, weight2, weight3];
    img.mMinMaxImg2 = minmax_img2;
    img.mMinMaxImg3 = minmax_img3;
    img.mPosition2DIdx =  pos2D_idx;
    img.mWidthInPercentageOfCanvas = width_in_percentage_of_canvas;
    img.mHeightInPercentageOfCanvas = height_in_percentage_of_canvas;
    img.mSortThisInDepth = true;
    //console.log(img.mMinMaxImg2[0] + " " + img.mMinMaxImg2[0]);
    //console.log(img.mMinMaxImg3[0] + " " + img.mMinMaxImg3[0]);
    this.mObjects.push(img);
    return this.mObjects.length-1;
};



SamIllustration3DObj.prototype.fGet1DIndicesFrom2DPoint = function(P2D_idx)
{
    return {x:this.mPoints2D[P2D_idx].mValueIdx1, y:this.mPoints2D[P2D_idx].mValueIdx2};
};

// add a line from a 2D point down to the "X-axis" or the "Y-axis"
// this is a helper function to make our code shorter -- this one will be used quite a lot
SamIllustration3DObj.prototype.fAddOrthogonalCoordinateLine = function(from2Dpoint_idx, to_axis, line_length, color, bDashed, bAddText, num_decimals)
{
    //var idx1D_00 =
    this.fAdd1DPoint(0.0, false);
    var idx1D_01 = this.fAdd1DPoint(line_length,false);     // used for -SIGN(A)*B
    var x_coord_idx = this.mPoints2D[from2Dpoint_idx].mValueIdx1;
    var y_coord_idx = this.mPoints2D[from2Dpoint_idx].mValueIdx2;
    var idx1D_02;
    var idx2D_00;
    var text_idx = -1;
    var line_idx;

    if(to_axis == "X-axis")     // line from 2D point to X-axis
    {
        idx1D_02 = this.fAddFunctionOfTwo1DPoints(y_coord_idx, idx1D_01, SAM_FUNC_NEG_SIGN_OF_A_TIMES_B, false);
        idx2D_00 = this.fAdd2DPoint(x_coord_idx, idx1D_02);
        if(bAddText)
        {
            text_idx = this.fAddText(idx2D_00, idx2D_00, color, [x_coord_idx], num_decimals, "center", "wrt_to_text_point");
        }
    }
    else                        // line from 2D point to Y-axis
    {
        idx1D_02 = this.fAddFunctionOfTwo1DPoints(x_coord_idx, idx1D_01, SAM_FUNC_NEG_SIGN_OF_A_TIMES_B, false);
        idx2D_00 = this.fAdd2DPoint(idx1D_02, y_coord_idx);
        if(bAddText)
        {
            text_idx = this.fAddText(idx2D_00, idx2D_00, color, [y_coord_idx], num_decimals, "wrt_to_text_point", "middle");
        }
    }
    line_idx = this.fAdd2DLine(idx2D_00, from2Dpoint_idx, color, 2, false, bDashed, 5.0, 2);
    return {line_idx:line_idx, text_idx:text_idx};
};

// add a line from a 2D point down to the "X-axis" or the "Y-axis", showing VECTOR ADDITION as text
// this is a helper function to make our code shorter
SamIllustration3DObj.prototype.fAddOrthogonalCoordinateLineOperator = function(from2Dpoint_idx, to_axis, line_length, color, bDashed, num_decimals)
{
    //var idx1D_00 =
    this.fAdd1DPoint(0.0, false);
    var idx1D_01 = this.fAdd1DPoint(line_length,false);     // used for -SIGN(A)*B
    var idx1D_02;
    var x_coord_idx = this.mPoints2D[from2Dpoint_idx].mValueIdx1;
    var y_coord_idx = this.mPoints2D[from2Dpoint_idx].mValueIdx2;
    var idx2D_00;
    var text_idx = -1;
    var line_idx;
    var coord_idx;

    // init coord_idx and generate extra coordinates for lines
    if(to_axis == "X-axis")
    {
        coord_idx = x_coord_idx;
        idx1D_02 = this.fAddFunctionOfTwo1DPoints(y_coord_idx, idx1D_01, SAM_FUNC_NEG_SIGN_OF_A_TIMES_B, false);
        idx2D_00 = this.fAdd2DPoint(x_coord_idx, idx1D_02);
    }
    else
    {
        coord_idx = y_coord_idx;
        idx1D_02 = this.fAddFunctionOfTwo1DPoints(x_coord_idx, idx1D_01, SAM_FUNC_NEG_SIGN_OF_A_TIMES_B, false);
        idx2D_00 = this.fAdd2DPoint(idx1D_02, y_coord_idx);
    }
    // create orthogonal line
    line_idx = this.fAdd2DLine(idx2D_00, from2Dpoint_idx, color, 2, false, bDashed, 5.0, 2);

    // next, create array of string and numbers for the text, and add text
    var arrayOfTextAndNumbers = [];
    arrayOfTextAndNumbers.push(coord_idx);

    // make sure than you do not write out "1+-5=-4" but rather "1-5=-4", so use fAddOperationText

    if(to_axis == "X-axis")
    {
        text_idx = this.fAddOperationText(idx2D_00, idx2D_00, color, arrayOfTextAndNumbers, num_decimals, "center", "wrt_to_text_point");
    }
    else
    {
        text_idx = this.fAddOperationText(idx2D_00, idx2D_00, color, arrayOfTextAndNumbers, num_decimals, "wrt_to_text_point", "middle");
    }

    return {line_idx:line_idx, text_idx:text_idx};
};

// fCreate2DPointFromLineSegment(): helper function compute a point: p = p1 + radius * (p2-p1).normalized()
// args:
//      p1_idx    : starting point
//      p2_idx:   : ending point
//      radius    : the radius (or length) along the line segment p1 to p2
SamIllustration3DObj.prototype.fCreate2DPointFromLineSegment = function(p1_idx, p2_idx, radius)
{
    var p1_x_idx = this.mPoints2D[p1_idx].mValueIdx1;
    var p1_y_idx = this.mPoints2D[p1_idx].mValueIdx2;
    var p2_x_idx = this.mPoints2D[p2_idx].mValueIdx1;
    var p2_y_idx = this.mPoints2D[p2_idx].mValueIdx2;
    // compute p2x - p1x and p2y - p1y
    var p2_minus_p1_x_idx = this.fAddFunctionOfTwo1DPoints(p2_x_idx, p1_x_idx, SAM_FUNC_SUB, false);
    var p2_minus_p1_y_idx = this.fAddFunctionOfTwo1DPoints(p2_y_idx, p1_y_idx, SAM_FUNC_SUB, false);

    // compute (p2x - p1x)^2 and (p2y - p1y)^2
    var xsquare_idx = this.fAddFunctionOfTwo1DPoints(p2_minus_p1_x_idx, p2_minus_p1_x_idx, SAM_FUNC_MUL, false);
    var ysquare_idx = this.fAddFunctionOfTwo1DPoints(p2_minus_p1_y_idx, p2_minus_p1_y_idx, SAM_FUNC_MUL, false);
    var square_len_idx = this.fAddFunctionOfTwo1DPoints(xsquare_idx, ysquare_idx, SAM_FUNC_ADD, false);
    // compute LEN = SQRT ( (p2x - p1x)^2 + (p2y - p1y)^2 )
    var len_idx = this.fAddFunctionOfTwo1DPoints(square_len_idx, 0, SAM_FUNC_SQRT, false);

    var radius_idx = this.fAdd1DPoint(radius, false);
    // compute t = radius / LEN
    var t_idx = this.fAddFunctionOfTwo1DPoints(radius_idx, len_idx, SAM_FUNC_DIV, false);

    // compute t*(p2-p1)
    var t_xdiff_idx = this.fAddFunctionOfTwo1DPoints(t_idx, p2_minus_p1_x_idx, SAM_FUNC_MUL, false);
    var t_ydiff_idx = this.fAddFunctionOfTwo1DPoints(t_idx, p2_minus_p1_y_idx, SAM_FUNC_MUL, false);

    // compute p1 + t * (p2-p1)
    var point_x_idx = this.fAddFunctionOfTwo1DPoints(p1_x_idx, t_xdiff_idx, SAM_FUNC_ADD, false);
    var point_y_idx = this.fAddFunctionOfTwo1DPoints(p1_y_idx, t_ydiff_idx, SAM_FUNC_ADD, false);
    return this.fAdd2DPoint(point_x_idx, point_y_idx);
};

// fCreateRightAngleLines(): helper function to add right angle with a certain "radius"
// args:
//      center_idx : starting point
//      p1_idx     : one end point
//      p2_idx:    : the other end point
//      radius     : the radius (or size, or length) of the right angle sign
SamIllustration3DObj.prototype.fCreateRightAngleLines = function(center_idx, p1_idx, p2_idx, radius, color, linewidth)
{
    var c_x_idx = this.mPoints2D[center_idx].mValueIdx1;
    var c_y_idx = this.mPoints2D[center_idx].mValueIdx2;
    var RA1_2D_idx = this.fCreate2DPointFromLineSegment(center_idx, p1_idx, radius);
    var RA2_2D_idx = this.fCreate2DPointFromLineSegment(center_idx, p2_idx, radius);

    var RA1_x_idx = this.mPoints2D[RA1_2D_idx].mValueIdx1;
    var RA1_y_idx = this.mPoints2D[RA1_2D_idx].mValueIdx2;
    var RA2_x_idx = this.mPoints2D[RA2_2D_idx].mValueIdx1;
    var RA2_y_idx = this.mPoints2D[RA2_2D_idx].mValueIdx2;
    // RA1 - center

    var RA1_minus_c_x_idx = this.fAddFunctionOfTwo1DPoints(RA1_x_idx, c_x_idx, SAM_FUNC_SUB, false);
    var RA1_minus_c_y_idx = this.fAddFunctionOfTwo1DPoints(RA1_y_idx, c_y_idx, SAM_FUNC_SUB, false);
    // RA2 + (RA1 - center)
    var RA_middle_x_idx = this.fAddFunctionOfTwo1DPoints(RA1_minus_c_x_idx, RA2_x_idx, SAM_FUNC_ADD, false);
    var RA_middle_y_idx = this.fAddFunctionOfTwo1DPoints(RA1_minus_c_y_idx, RA2_y_idx, SAM_FUNC_ADD, false);
    var RA_middle_idx = this.fAdd2DPoint(RA_middle_x_idx, RA_middle_y_idx);

    this.fAdd2DLine(RA1_2D_idx, RA_middle_idx, color, linewidth, false, false, 0,0);
    this.fAdd2DLine(RA_middle_idx, RA2_2D_idx, color, linewidth, false, false, 0,0);
    this.fAdd2DLine(RA2_2D_idx, center_idx, color, linewidth, false, false, 0,0);
    this.fAdd2DLine(center_idx, RA1_2D_idx, color, linewidth, false, false, 0,0);
};

// intersection two lines: O1 + t*E1 and O2 + s*E2
SamIllustration3DObj.prototype.fIntersect2DLines = function(O1, E1, O2, E2)
{
    var O1c      = this.fGet1DIndicesFrom2DPoint(O1);
    var O2c      = this.fGet1DIndicesFrom2DPoint(O2);
    var E1c      = this.fGet1DIndicesFrom2DPoint(E1);
    var E2c      = this.fGet1DIndicesFrom2DPoint(E2);
    var o1o2x    = this.fAddFunctionOfTwo1DPoints(O1c.x, O2c.x, SAM_FUNC_SUB, false);
    var o1o2y    = this.fAddFunctionOfTwo1DPoints(O1c.y, O2c.y, SAM_FUNC_SUB, false);
    var o1o2xe2y = this.fAddFunctionOfTwo1DPoints(o1o2x, E2c.y, SAM_FUNC_MUL, false);
    var o1o2ye2x = this.fAddFunctionOfTwo1DPoints(o1o2y, E2c.x, SAM_FUNC_MUL, false);
    var B        = this.fAddFunctionOfTwo1DPoints(o1o2xe2y, o1o2ye2x, SAM_FUNC_SUB, false);
    // solution is A*t = B
    var e1ye2x = this.fAddFunctionOfTwo1DPoints(E1c.y, E2c.x, SAM_FUNC_MUL, false);
    var e1xe2y = this.fAddFunctionOfTwo1DPoints(E1c.x, E2c.y, SAM_FUNC_MUL, false);
    var A      = this.fAddFunctionOfTwo1DPoints(e1ye2x, e1xe2y, SAM_FUNC_SUB, false);
    var t      = this.fAddFunctionOfTwo1DPoints(B, A, SAM_FUNC_DIV, false);
    var tE1x   = this.fAddFunctionOfTwo1DPoints(t, E1c.x, SAM_FUNC_MUL, false);
    var tE1y   = this.fAddFunctionOfTwo1DPoints(t, E1c.y, SAM_FUNC_MUL, false);
    var x      = this.fAddFunctionOfTwo1DPoints(O1c.x, tE1x, SAM_FUNC_ADD, false);
    var y      = this.fAddFunctionOfTwo1DPoints(O1c.y, tE1y, SAM_FUNC_ADD, false);
    return       this.fAdd2DPoint(x,y);
};

/**
 * fCreateSquaredLengthOf2DVector() -- creates the squared length of a 2D vector
 * @param x_idx  -- index to the x-coordinate
 * @param y_idx  -- index to the y-coordinate
 * @return an index to the squared length of the vector (x,y)
 */
SamIllustration3DObj.prototype.fCreateSquaredLengthOf2DVector = function(x_idx, y_idx)
{
    var x2   = this.fAddFunctionOfTwo1DPoints(x_idx, x_idx, SAM_FUNC_MUL, false);
    var y2   = this.fAddFunctionOfTwo1DPoints(y_idx, y_idx, SAM_FUNC_MUL, false);
    return this.fAddFunctionOfTwo1DPoints(x2, y2, SAM_FUNC_ADD, false);
};

/**
 * fCreateLengthOf2DVector() -- creates the length of a 2D vector
 * @param x_idx  -- index to the x-coordinate
 * @param y_idx  -- index to the y-coordinate
 * @return an index to the length of the vector (x,y)
 */
SamIllustration3DObj.prototype.fCreateLengthOf2DVector = function(x_idx, y_idx)
{
    var len2 = this.fCreateSquaredLengthOf2DVector(x_idx, y_idx);
    return this.fAddFunctionOfTwo1DPoints(len2, 0, SAM_FUNC_SQRT, false);
};

/**
 * fCreate2DDotProductIdx() -- creates 2D dot product of two vectors
 * @param x1_idx  -- index to the 1st x-coordinate
 * @param y1_idx  -- index to the 1st y-coordinate
 * @param x2_idx  -- index to the 2nd x-coordinate
 * @param y2_idx  -- index to the 2nd y-coordinate
 * @return an index to the dot product of the two vectors
 */
SamIllustration3DObj.prototype.fCreate2DDotProductIdx = function(x1_idx, y1_idx, x2_idx, y2_idx)
{
    var x1x2 = this.fAddFunctionOfTwo1DPoints(x1_idx, x2_idx, SAM_FUNC_MUL, false);
    var y1y2 = this.fAddFunctionOfTwo1DPoints(y1_idx, y2_idx, SAM_FUNC_MUL, false);
    return this.fAddFunctionOfTwo1DPoints(x1x2, y1y2, SAM_FUNC_ADD, false);
};

SamIllustration3DObj.prototype.fCreate2DDotProduct = function(P1_2D_idx, P2_2D_idx)
{
    var P1c = this.fGet1DIndicesFrom2DPoint(P1_2D_idx);
    var P2c = this.fGet1DIndicesFrom2DPoint(P2_2D_idx);
    var x1x2 = this.fAddFunctionOfTwo1DPoints(P1c.x, P2c.x, SAM_FUNC_MUL, false);
    var y1y2 = this.fAddFunctionOfTwo1DPoints(P1c.y, P2c.y, SAM_FUNC_MUL, false);
    return this.fAddFunctionOfTwo1DPoints(x1x2, y1y2, SAM_FUNC_ADD, false);
};

SamIllustration3DObj.prototype.fCreate2DProjection = function(P_2D_idx, Proj_onto_vec_2D_idx, moveable)
{
    var dp  = this.fCreate2DDotProduct(P_2D_idx, Proj_onto_vec_2D_idx);
    var len = this.fCreate2DDotProduct(Proj_onto_vec_2D_idx, Proj_onto_vec_2D_idx);
    var k   = this.fAddFunctionOfTwo1DPoints(dp, len, SAM_FUNC_DIV, false);
    return this.fScalarMult2DVector(k, Proj_onto_vec_2D_idx, moveable);
};

/**
 * fCreateNormalized2DVectorIdx() -- creates a normalized vector
 * @param x_idx  -- index to the x-coordinate
 * @param y_idx  -- index to the y-coordinate
 * @return {Object} -- two indices to the normalized x and y coordinates
 */
SamIllustration3DObj.prototype.fCreateNormalized2DVectorIdx = function(x_idx, y_idx)
{
    var len = this.fCreateLengthOf2DVector(x_idx, y_idx);
    var normalized_x = this.fAddFunctionOfTwo1DPoints(x_idx, len, SAM_FUNC_DIV, false);      // normalized x
    var normalized_y = this.fAddFunctionOfTwo1DPoints(y_idx, len, SAM_FUNC_DIV, false);      // normalized y
    return {x_idx:normalized_x, y_idx:normalized_y};
};

SamIllustration3DObj.prototype.fCreateNormalized2DVector = function(P2D_idx)
{
    var coords = this.fGet1DIndicesFrom2DPoint(P2D_idx);
    var len = this.fCreateLengthOf2DVector(coords.x, coords.y);
    var normalized_x = this.fAddFunctionOfTwo1DPoints(coords.x, len, SAM_FUNC_DIV, false);      // normalized x
    var normalized_y = this.fAddFunctionOfTwo1DPoints(coords.y, len, SAM_FUNC_DIV, false);      // normalized y
    return this.fAdd2DPoint(normalized_x, normalized_y);
};

SamIllustration3DObj.prototype.fAdd2DVectors = function(u_2D_idx, v_2D_idx, moveable)
{
    var U = this.fGet1DIndicesFrom2DPoint(u_2D_idx);
    var V = this.fGet1DIndicesFrom2DPoint(v_2D_idx);
    var uvx = this.fAddFunctionOfTwo1DPoints(U.x, V.x, SAM_FUNC_ADD, moveable);
    var uvy = this.fAddFunctionOfTwo1DPoints(U.y, V.y, SAM_FUNC_ADD, moveable);
    return this.fAdd2DPoint(uvx, uvy);
};

SamIllustration3DObj.prototype.fSub2DVectors = function(u_2D_idx, v_2D_idx, moveable)
{
    var U = this.fGet1DIndicesFrom2DPoint(u_2D_idx);
    var V = this.fGet1DIndicesFrom2DPoint(v_2D_idx);
    var uvx = this.fAddFunctionOfTwo1DPoints(U.x, V.x, SAM_FUNC_SUB, moveable);
    var uvy = this.fAddFunctionOfTwo1DPoints(U.y, V.y, SAM_FUNC_SUB, moveable);
    return this.fAdd2DPoint(uvx, uvy);
};

SamIllustration3DObj.prototype.fScalarMult2DVector = function(factor_1D_idx, v_2D_idx, moveable)
{
    var V = this.fGet1DIndicesFrom2DPoint(v_2D_idx);
    var fx = this.fAddFunctionOfTwo1DPoints(factor_1D_idx, V.x, SAM_FUNC_MUL, moveable);
    var fy = this.fAddFunctionOfTwo1DPoints(factor_1D_idx, V.y, SAM_FUNC_MUL, moveable);
    return this.fAdd2DPoint(fx, fy);
};

SamIllustration3DObj.prototype.fRotate2DVectorBy90Deg = function(v_2D_idx)
{
    var V    = this.fGet1DIndicesFrom2DPoint(v_2D_idx);
    var zero = this.fAdd1DPoint(0,false);
    var nx   = this.fAddFunctionOfTwo1DPoints(zero, V.y, SAM_FUNC_SUB, false);    // negate y
    return this.fAdd2DPoint(nx, V.x);
};

SamIllustration3DObj.prototype.fCreateScaling2DMatrix = function(x_scale_idx, y_scale_idx)
{
    var zero        = this.fAdd1DPoint(0.0, false);
    return {m00:x_scale_idx, m01:zero,     // return the indices to four variables making up a matrix
            m10:zero,        m11:y_scale_idx};
};

SamIllustration3DObj.prototype.fCreateShearing2DMatrix = function(shear_factor_idx, shear_in_x_as_func_of_y)
{
    var zero = this.fAdd1DPoint(0.0, false);
    var one  = this.fAdd1DPoint(1.0, false);
    if(shear_in_x_as_func_of_y)
    {
        return {m00:one,  m01:shear_factor_idx,
                m10:zero, m11:one};
    }
    else
    {
        return {m00:one,              m01:zero,
                m10:shear_factor_idx, m11:one};
    }
};

SamIllustration3DObj.prototype.fCreateRotation2DMatrix = function(angle_idx)
{
    var zero        = this.fAdd1DPoint(0.0, false);
    var cosphi      = this.fAddFunctionOfTwo1DPoints(angle_idx, angle_idx, SAM_FUNC_COSINE, false); //  cos(phi)
    var sinphi      = this.fAddFunctionOfTwo1DPoints(angle_idx, angle_idx, SAM_FUNC_SINE, false);   //  sin(phi)
    var neg_sinphi  = this.fAddFunctionOfTwo1DPoints(zero, sinphi, SAM_FUNC_SUB, false);            // -sin(phi)

    return {m00:cosphi, m01:neg_sinphi,     // return the indices to four variables making up a matrix
            m10:sinphi, m11:cosphi};
};

// M is the matrix: m00, m01, m10, m11
SamIllustration3DObj.prototype.fCreate2DDeterminant = function(M)
{
    var t1  = this.fAddFunctionOfTwo1DPoints(M.m00, M.m11, SAM_FUNC_MUL, false);
    var t2  = this.fAddFunctionOfTwo1DPoints(M.m10, M.m01, SAM_FUNC_MUL, false);
    return  this.fAddFunctionOfTwo1DPoints(t1, t2, SAM_FUNC_SUB, false);
};

// M is the matrix: m00, m01,  m10, m11,
// see fCreate2DDeterminant() for info on how M is constructed
// vec is a vector (x, y,)
// the result is a vector (x,y)
SamIllustration3DObj.prototype.fCreate2DCramersRuleSolution = function(M, vec)
{
    var det  = this.fCreate2DDeterminant(M);
    var idet = this.fAddFunctionOfTwo1DPoints(CONST_ONE, det, SAM_FUNC_DIV, false);

    var Mx = { m00: vec.x, m01: M.m01,
               m10: vec.y, m11: M.m11};

    var My = { m00: M.m00, m01: vec.x,
               m10: M.m10, m11: vec.y};

    var Mx_det = this.fCreate2DDeterminant(Mx);
    var My_det = this.fCreate2DDeterminant(My);
    var X_result  = this.fAddFunctionOfTwo1DPoints(idet, Mx_det, SAM_FUNC_MUL, false);
    var Y_result  = this.fAddFunctionOfTwo1DPoints(idet, My_det, SAM_FUNC_MUL, false);

    return {x:X_result, y:Y_result};    // return the indices to two variables making up the vector
};


// M is the matrix: m00, m01, m10, m11
SamIllustration3DObj.prototype.fCreate2DMatrixInverse = function(M)
{
    var det  = this.fCreate2DDeterminant(M);
    var idet = this.fAddFunctionOfTwo1DPoints(CONST_ONE, det, SAM_FUNC_DIV, false);
    var m00  = this.fAddFunctionOfTwo1DPoints(idet, M.m11, SAM_FUNC_MUL, false);
    var m11  = this.fAddFunctionOfTwo1DPoints(idet, M.m00, SAM_FUNC_MUL, false);
    var mm01  = this.fAddFunctionOfTwo1DPoints(CONST_ZERO, M.m01, SAM_FUNC_SUB, false); // negate
    var mm10  = this.fAddFunctionOfTwo1DPoints(CONST_ZERO, M.m10, SAM_FUNC_SUB, false); // negate
    var m01  = this.fAddFunctionOfTwo1DPoints(idet, mm01, SAM_FUNC_MUL, false);
    var m10  = this.fAddFunctionOfTwo1DPoints(idet, mm10, SAM_FUNC_MUL, false);
    return {m00:m00, m01:m01,     // return the indices to four variables making up a matrix
            m10:m10, m11:m11};
};


// note matrix is on the from as returned from fCreateRotation2DMatrix(), i.e, m00, m01, m10, m11
SamIllustration3DObj.prototype.fMultiplyMatrixByVector2D = function(matrix, v_2D_idx)
{
    var V  = this.fGet1DIndicesFrom2DPoint(v_2D_idx);
    var t1 = this.fAddFunctionOfTwo1DPoints(matrix.m00, V.x, SAM_FUNC_MUL, false);
    var t2 = this.fAddFunctionOfTwo1DPoints(matrix.m01, V.y, SAM_FUNC_MUL, false);
    var x  = this.fAddFunctionOfTwo1DPoints(t1, t2, SAM_FUNC_ADD, false);

    var t3 = this.fAddFunctionOfTwo1DPoints(matrix.m10, V.x, SAM_FUNC_MUL, false);
    var t4 = this.fAddFunctionOfTwo1DPoints(matrix.m11, V.y, SAM_FUNC_MUL, false);
    var y  = this.fAddFunctionOfTwo1DPoints(t3, t4, SAM_FUNC_ADD, false);

    return this.fAdd2DPoint(x, y);
};

SamIllustration3DObj.prototype.fMultiplyMatrixByMatrix2D = function(matrixL, matrixR)  // M_L * M_R
{
    var t1,t2;
    t1 = this.fAddFunctionOfTwo1DPoints(matrixL.m00, matrixR.m00, SAM_FUNC_MUL, false);
    t2 = this.fAddFunctionOfTwo1DPoints(matrixL.m01, matrixR.m10, SAM_FUNC_MUL, false);
    var m00 = this.fAddFunctionOfTwo1DPoints(t1, t2, SAM_FUNC_ADD, false);

    t1 = this.fAddFunctionOfTwo1DPoints(matrixL.m00, matrixR.m01, SAM_FUNC_MUL, false);
    t2 = this.fAddFunctionOfTwo1DPoints(matrixL.m01, matrixR.m11, SAM_FUNC_MUL, false);
    var m01 = this.fAddFunctionOfTwo1DPoints(t1, t2, SAM_FUNC_ADD, false);

    t1 = this.fAddFunctionOfTwo1DPoints(matrixL.m10, matrixR.m00, SAM_FUNC_MUL, false);
    t2 = this.fAddFunctionOfTwo1DPoints(matrixL.m11, matrixR.m10, SAM_FUNC_MUL, false);
    var m10 = this.fAddFunctionOfTwo1DPoints(t1, t2, SAM_FUNC_ADD, false);

    t1 = this.fAddFunctionOfTwo1DPoints(matrixL.m10, matrixR.m01, SAM_FUNC_MUL, false);
    t2 = this.fAddFunctionOfTwo1DPoints(matrixL.m11, matrixR.m11, SAM_FUNC_MUL, false);
    var m11 = this.fAddFunctionOfTwo1DPoints(t1, t2, SAM_FUNC_ADD, false);

    return {m00:m00, m01:m01,          // return the indices to four variables making up a matrix
            m10:m10, m11:m11};
};

// this one is for adding 2x2 matrices to the canvas, where the numbers can be updated
// x_idx: is just on the left side of the leftmost number
// y_idx: middle the matrix
// separation is an offset between the numbers in the middle
// leftMatrixIdx, rightMatrixIdx: indices to LaTeX formulae
// matrix is the matrix: m00, m01, m10, m11
// leftColumnColor, rightColumnColor: color of the column vectors in the matrix
// example: illustration.fAdd2DMatrixUpdatable(-1.0, -1.0, 2.5, 0, 1, M, RED_COLOR, GREEN_COLOR);
SamIllustration3DObj.prototype.fAdd2x2MatrixUpdatable = function(x_idx, y_idx, separation, leftMatrixIdx, rightMatrixIdx, matrix, leftColumnColor, rightColumnColor)
{
    // Will returns handles to all the objects.
    var handle_array = new Array();

    var delta_y_factor = this.fAdd1DPoint(0.4, false);
    var half = this.fAdd1DPoint(0.5, false);
    var height_1D_idx = this.fCreateFontHeight1DIdx();
    var delta_y = this.fAddFunctionOfTwo1DPoints(delta_y_factor, height_1D_idx, SAM_FUNC_MUL, false);
    var half_height = this.fAddFunctionOfTwo1DPoints(half, height_1D_idx, SAM_FUNC_MUL, false);

    var deltay1 =   this.fAddFunctionOfTwo1DPoints(half_height, delta_y, SAM_FUNC_ADD, false);

    var separation_const = this.fAdd1DPoint(separation, false);
    var delta_x = this.fAddFunctionOfTwo1DPoints(height_1D_idx, separation_const, SAM_FUNC_MUL, false);

    var mtx_x1  = this.fAddFunctionOfTwo1DPoints(x_idx, height_1D_idx, SAM_FUNC_ADD, false);
    var mtx_y1  = this.fAddFunctionOfTwo1DPoints(y_idx, deltay1, SAM_FUNC_ADD, false);
    var mtx_y2  = this.fAddFunctionOfTwo1DPoints(mtx_y1, height_1D_idx, SAM_FUNC_SUB, false);
    var mtx_x2  = this.fAddFunctionOfTwo1DPoints(mtx_x1, delta_x, SAM_FUNC_ADD, false);
    var mtx_P11 = this.fAdd2DPoint(mtx_x1, mtx_y1);
    var mtx_P21 = this.fAdd2DPoint(mtx_x1, mtx_y2);
    var mtx_P12 = this.fAdd2DPoint(mtx_x2, mtx_y1);
    var mtx_P22 = this.fAdd2DPoint(mtx_x2, mtx_y2);

    var dx_offset  = this.fLazyAdd2DPoint(-7, 0, false);
    var dx2_offset = this.fLazyAdd2DPoint(0, 0, false);

    // set up LaTeX formulae
    var mtx_A     = this.fAdd2DPoint(mtx_x1, y_idx);
    var mtx_A_end = this.fAdd2DPoint(mtx_x2, y_idx);
    handle_array.push(this.fAddPixelEquation(mtx_A, mtx_A, dx_offset, leftMatrixIdx, "right", "middle"));
    handle_array.push(this.fAddPixelEquation(mtx_A_end, mtx_A_end, dx2_offset, rightMatrixIdx, "center", "middle"));

    // 2D matrix
    handle_array.push(this.fAddText(mtx_P11, mtx_P11, leftColumnColor,  [matrix.m00], 1, "right", "middle"));
    handle_array.push(this.fAddText(mtx_P21, mtx_P21, leftColumnColor,  [matrix.m10], 1, "right", "middle"));
    handle_array.push(this.fAddText(mtx_P12, mtx_P12, rightColumnColor, [matrix.m01], 1, "right", "middle"));
    handle_array.push(this.fAddText(mtx_P22, mtx_P22, rightColumnColor, [matrix.m11], 1, "right", "middle"));

    //this.fAdd2DCirclePixelRadius(mtx_P11, 5, 0.0, BLACK_COLOR, BLUE_COLOR, true); // debug

    return handle_array;
};

// this one is for 3x3 adding matrices to the canvas, where the numbers can be updated
// x_idx: is just on the left side of the leftmost number
// y_idx: middle the matrix
// separation is an offset between the numbers in the middle
// leftMatrixIdx, rightMatrixIdx: indices to LaTeX formulae
// matrix is the matrix: m00, m01, m02, m10, etc.
// leftColumnColor, midColumnColor, rightColumnColor: color of the column vectors in the matrix
// example: illustration.fAdd2DMatrixUpdatable(-1.0, -1.0, 2.5, 0, 1, M, RED_COLOR, GREEN_COLOR);
SamIllustration3DObj.prototype.fAdd3x3MatrixUpdatable = function(x_idx, y_idx, separation, leftMatrixIdx, rightMatrixIdx, matrix, leftColumnColor, midColumnColor, rightColumnColor)
{
    var half = this.fAdd1DPoint(0.5, false);
    var height_1D_idx = this.fCreateFontHeight1DIdx();
    var half_height = this.fAddFunctionOfTwo1DPoints(half, height_1D_idx, SAM_FUNC_MUL, false);
    var delta_y_factor = this.fAdd1DPoint(1.2, false);
    var delta_y = this.fAddFunctionOfTwo1DPoints(delta_y_factor, height_1D_idx, SAM_FUNC_MUL, false);
    var deltay1 =   this.fAddFunctionOfTwo1DPoints(half_height, delta_y, SAM_FUNC_ADD, false);

    var separation_const = this.fAdd1DPoint(separation, false);
    var delta_x = this.fAddFunctionOfTwo1DPoints(height_1D_idx, separation_const, SAM_FUNC_MUL, false);

    var y_eq    = this.fAddFunctionOfTwo1DPoints(y_idx, height_1D_idx, SAM_FUNC_ADD, false);
    var y_eq2   = this.fAddFunctionOfTwo1DPoints(y_eq, height_1D_idx, SAM_FUNC_SUB, false); // for right parenthesis

    var mtx_x1  = this.fAddFunctionOfTwo1DPoints(x_idx, height_1D_idx, SAM_FUNC_ADD, false);
    var mtx_y1  = this.fAddFunctionOfTwo1DPoints(y_idx, deltay1, SAM_FUNC_ADD, false);
    var mtx_y2  = this.fAddFunctionOfTwo1DPoints(mtx_y1, height_1D_idx, SAM_FUNC_SUB, false);
    var mtx_x2  = this.fAddFunctionOfTwo1DPoints(mtx_x1, delta_x, SAM_FUNC_ADD, false);
    var mtx_x3  = this.fAddFunctionOfTwo1DPoints(mtx_x2, delta_x, SAM_FUNC_ADD, false);
    var mtx_y3  = this.fAddFunctionOfTwo1DPoints(mtx_y2, height_1D_idx, SAM_FUNC_SUB, false);
    var mtx_P11 = this.fAdd2DPoint(mtx_x1, mtx_y1);
    var mtx_P21 = this.fAdd2DPoint(mtx_x1, mtx_y2);
    var mtx_P31 = this.fAdd2DPoint(mtx_x1, mtx_y3);
    var mtx_P12 = this.fAdd2DPoint(mtx_x2, mtx_y1);
    var mtx_P22 = this.fAdd2DPoint(mtx_x2, mtx_y2);
    var mtx_P32 = this.fAdd2DPoint(mtx_x2, mtx_y3);
    var mtx_P13 = this.fAdd2DPoint(mtx_x3, mtx_y1);
    var mtx_P23 = this.fAdd2DPoint(mtx_x3, mtx_y2);
    var mtx_P33 = this.fAdd2DPoint(mtx_x3, mtx_y3);

    var dx_offset  = this.fLazyAdd2DPoint(-7, 0, false);
    var mtx_A     = this.fAdd2DPoint(mtx_x1, y_idx);
    this.fAddPixelEquation(mtx_A, mtx_A, dx_offset, leftMatrixIdx, "right", "middle");

    var mx = this.fAddFunctionOfTwo1DPoints(mtx_x3, half_height, SAM_FUNC_ADD, false);
    var mtx_A2_end = this.fAdd2DPoint(mx, y_eq2);
    this.fAddPixelEquation(mtx_A2_end, mtx_A2_end, dx_offset, rightMatrixIdx, "center", "middle");

    // 2D matrix
    this.fAddText(mtx_P11, mtx_P11, leftColumnColor, [matrix.m00], 1, "right", "middle");
    this.fAddText(mtx_P21, mtx_P21, leftColumnColor, [matrix.m10], 1, "right", "middle");
    this.fAddText(mtx_P31, mtx_P31, leftColumnColor, [matrix.m20], 1, "right", "middle");
    this.fAddText(mtx_P12, mtx_P12, midColumnColor,  [matrix.m01], 1, "right", "middle");
    this.fAddText(mtx_P22, mtx_P22, midColumnColor,  [matrix.m11], 1, "right", "middle");
    this.fAddText(mtx_P32, mtx_P32, midColumnColor,  [matrix.m12], 1, "right", "middle");
    this.fAddText(mtx_P13, mtx_P13, rightColumnColor, [matrix.m02], 1, "right", "middle");
    this.fAddText(mtx_P23, mtx_P23, rightColumnColor, [matrix.m12], 1, "right", "middle");
    this.fAddText(mtx_P33, mtx_P33, rightColumnColor, [matrix.m22], 1, "right", "middle");

    //this.fAdd2DCirclePixelRadius(PP, 5, 0.0, BLACK_COLOR, BLUE_COLOR, true); // debug
};

// this one is for 3x1 adding matrices to the canvas, where the numbers can be updated
// x_idx: is just on the left side of the leftmost number
// y_idx: middle the matrix
// separation is an offset between the numbers in the middle
// leftMatrixIdx, rightMatrixIdx: indices to LaTeX formulae
// matrix is the matrix: m00, m01, m02, m10, etc.
// leftColumnColor, midColumnColor, rightColumnColor: color of the column vectors in the matrix
// example: illustration.fAdd3x1MatrixUpdatable(-1.0, -1.0, 2.5, 0, 1, M, RED_COLOR);
SamIllustration3DObj.prototype.fAdd3x1MatrixUpdatable = function(x_idx, y_idx, separation, leftMatrixIdx, rightMatrixIdx, matrix, columnColor)
{
    var handle_array = new Array();
    var half = this.fAdd1DPoint(0.5, false);
    var three = this.fAdd1DPoint(3.0, false);
    var height_1D_idx = this.fCreateFontHeight1DIdx();
    var half_height = this.fAddFunctionOfTwo1DPoints(half, height_1D_idx, SAM_FUNC_MUL, false);
    var three_heights = this.fAddFunctionOfTwo1DPoints(three, height_1D_idx, SAM_FUNC_MUL, false);
    var delta_y_factor = this.fAdd1DPoint(1.2, false);
    var delta_y = this.fAddFunctionOfTwo1DPoints(delta_y_factor, height_1D_idx, SAM_FUNC_MUL, false);
    var deltay1 =   this.fAddFunctionOfTwo1DPoints(half_height, delta_y, SAM_FUNC_ADD, false);

    var separation_const = this.fAdd1DPoint(separation, false);
    var delta_x = this.fAddFunctionOfTwo1DPoints(height_1D_idx, separation_const, SAM_FUNC_MUL, false);

    var y_eq    = this.fAddFunctionOfTwo1DPoints(y_idx, height_1D_idx, SAM_FUNC_ADD, false);
    var y_eq2   = this.fAddFunctionOfTwo1DPoints(y_eq, height_1D_idx, SAM_FUNC_SUB, false); // for right parenthesis

    var mtx_x1  = this.fAddFunctionOfTwo1DPoints(x_idx, height_1D_idx, SAM_FUNC_ADD, false);
    var mtx_y1  = this.fAddFunctionOfTwo1DPoints(y_idx, deltay1, SAM_FUNC_ADD, false);
    var mtx_y2  = this.fAddFunctionOfTwo1DPoints(mtx_y1, height_1D_idx, SAM_FUNC_SUB, false);
    var mtx_y3  = this.fAddFunctionOfTwo1DPoints(mtx_y2, height_1D_idx, SAM_FUNC_SUB, false);
    var mtx_P11 = this.fAdd2DPoint(mtx_x1, mtx_y1);
    var mtx_P21 = this.fAdd2DPoint(mtx_x1, mtx_y2);
    var mtx_P31 = this.fAdd2DPoint(mtx_x1, mtx_y3);

    var dx_offset  = this.fLazyAdd2DPoint(-7, 0, false);
    var mtx_A     = this.fAdd2DPoint(mtx_x1, y_idx);
    var pix_eq1 = this.fAddPixelEquation(mtx_A, mtx_A, dx_offset, leftMatrixIdx, "right", "middle");
    handle_array.push(pix_eq1);

    var mx = this.fAddFunctionOfTwo1DPoints(mtx_x1, half_height, SAM_FUNC_ADD, false);
    var mtx_A2_end = this.fAdd2DPoint(mx, y_eq2);
    var pix_eq2 = this.fAddPixelEquation(mtx_A2_end, mtx_A2_end, dx_offset, rightMatrixIdx, "center", "middle");
    handle_array.push(pix_eq2);

    // 3x1 matrix
    var text1 = this.fAddText(mtx_P11, mtx_P11, columnColor, [matrix.m00], 3, "right", "middle");
    handle_array.push(text1);
    var text2 = this.fAddText(mtx_P21, mtx_P21, columnColor, [matrix.m10], 3, "right", "middle");
    handle_array.push(text2);
    var text3 = this.fAddText(mtx_P31, mtx_P31, columnColor, [matrix.m20], 3, "right", "middle");
    handle_array.push(text3);
    //this.fAdd2DCirclePixelRadius(PP, 5, 0.0, BLACK_COLOR, BLUE_COLOR, true); // debug

    return handle_array;
};

SamIllustration3DObj.prototype.fAdd2DEquationPlusUpdatable = function(x_idx, y_idx, separation, equationIdx, updatableIdx, num_decimals)
{
    // Will returns handles to all the objects.
    var handle_array = new Array();

    var myoffset_x = this.fAdd1DPoint(-4.0, false);
    var myoffset_y = this.fAdd1DPoint(-2.5, false);
    var sep_x = this.fAdd1DPoint(separation, false);
    var final_x = this.fAddFunctionOfTwo1DPoints(sep_x, myoffset_x, SAM_FUNC_ADD, false);

    var dx_offset = this.fAdd2DPoint(final_x, myoffset_y);
    var coord = this.fAdd2DPoint(x_idx, y_idx);
   
    var pix_eq = this.fAddPixelEquation(coord, coord, dx_offset, equationIdx, "right", "middle");
    handle_array.push(pix_eq);
    var text = this.fAddText(coord, coord, BLACK_COLOR, [updatableIdx], num_decimals, "left", "middle");
    handle_array.push(text);

    return handle_array;
};


SamIllustration3DObj.prototype.fAdd2x2MatrixVecEqVecUpdatable = function(x_idx, y_idx, separation, leftEqIdx, matrix, middleEqIdx, vec_x_idx, vec_y_idx, rightEqIdx, leftColumnColor, rightColumnColor, sepearationFactorVector, separationFactorEndMath)
{
    var delta_y_factor = this.fAdd1DPoint(0.4, false);
    var half = this.fAdd1DPoint(0.50, false);
    var height_1D_idx = this.fCreateFontHeight1DIdx();
    var half_height = this.fAddFunctionOfTwo1DPoints(half, height_1D_idx, SAM_FUNC_MUL, false);
    var delta_y = this.fAddFunctionOfTwo1DPoints(delta_y_factor, height_1D_idx, SAM_FUNC_MUL, false);
    var deltay1 =   this.fAddFunctionOfTwo1DPoints(half_height, delta_y, SAM_FUNC_ADD, false);
    var factor = this.fAdd1DPoint(sepearationFactorVector, false);
    var height_factor = this.fAddFunctionOfTwo1DPoints(height_1D_idx, factor, SAM_FUNC_MUL, false);
    var factor2 = this.fAdd1DPoint(separationFactorEndMath, false);
    var height_factor2 = this.fAddFunctionOfTwo1DPoints(height_1D_idx, factor2, SAM_FUNC_MUL, false);

    var separation_const = this.fAdd1DPoint(separation, false);
    var delta_x = this.fAddFunctionOfTwo1DPoints(height_1D_idx, separation_const, SAM_FUNC_MUL, false);

    var mtx_x1  = this.fAddFunctionOfTwo1DPoints(x_idx, height_1D_idx, SAM_FUNC_ADD, false);
    var mtx_y1  = this.fAddFunctionOfTwo1DPoints(y_idx, deltay1, SAM_FUNC_ADD, false);
    var mtx_y2  = this.fAddFunctionOfTwo1DPoints(mtx_y1, height_1D_idx, SAM_FUNC_SUB, false);
    var mtx_x2  = this.fAddFunctionOfTwo1DPoints(mtx_x1, delta_x, SAM_FUNC_ADD, false);
    var mtx_x3  = this.fAddFunctionOfTwo1DPoints(mtx_x2, half_height, SAM_FUNC_SUB, false);
    var right_x = this.fAddFunctionOfTwo1DPoints(mtx_x1, height_factor2, SAM_FUNC_ADD, false);
    var mtx_P11 = this.fAdd2DPoint(mtx_x1, mtx_y1);
    var mtx_P21 = this.fAdd2DPoint(mtx_x1, mtx_y2);
    var mtx_P12 = this.fAdd2DPoint(mtx_x2, mtx_y1);
    var mtx_P22 = this.fAdd2DPoint(mtx_x2, mtx_y2);

    var dx_offset  = this.fLazyAdd2DPoint(-7, 0, false);
    var dx2_offset = this.fLazyAdd2DPoint(-5, 0, false);

    // set up LaTeX formulae
    var mtx_A     = this.fAdd2DPoint(mtx_x1, y_idx);
    var mtx_A_end = this.fAdd2DPoint(mtx_x3, y_idx);
    this.fAddPixelEquation(mtx_A, mtx_A, dx_offset, leftEqIdx, "right", "middle");
    this.fAddPixelEquation(mtx_A_end, mtx_A_end, dx2_offset, middleEqIdx, "left", "middle");

    // 2D matrix
    this.fAddText(mtx_P11, mtx_P11, leftColumnColor, [matrix.m00], 1, "right", "middle");
    this.fAddText(mtx_P21, mtx_P21, leftColumnColor, [matrix.m10], 1, "right", "middle");
    this.fAddText(mtx_P12, mtx_P12, rightColumnColor, [matrix.m01], 1, "right", "middle");
    this.fAddText(mtx_P22, mtx_P22, rightColumnColor, [matrix.m11], 1, "right", "middle");

    // vector on the righthand side
    var vx     = this.fAddFunctionOfTwo1DPoints(mtx_x3, height_factor, SAM_FUNC_ADD, false);
    var vx_pos = this.fAdd2DPoint(vx, mtx_y1);
    var vy_pos = this.fAdd2DPoint(vx, mtx_y2);
    this.fAddText(vx_pos, vx_pos, BLACK_COLOR, [vec_x_idx], 1, "right", "middle");
    this.fAddText(vy_pos, vy_pos, BLACK_COLOR, [vec_y_idx], 1, "right", "middle");

    var right_pos = this.fAdd2DPoint(right_x, y_idx);
    var dx3_offset = this.fLazyAdd2DPoint(0, 0, false);
    this.fAddPixelEquation(right_pos, right_pos, dx3_offset, rightEqIdx, "left", "middle");
    //this.fAdd2DCirclePixelRadius(vx_pos, 2, 0.0, BLACK_COLOR, BLUE_COLOR, true); // debug
};

SamIllustration3DObj.prototype.fCreateFontHeight1DIdx = function()
{
    var t = this.fAdd1DPoint(0.0, false);
    this.mValues1D[t].mValue = [0];
    this.mValues1D[t].mCanMove = false;
    this.mValues1D[t].mIsFunctionOfTwo1DPoints = true;
    this.mValues1D[t].mFunctionPointIdx1 = 0;                   // not used
    this.mValues1D[t].mFunctionPointIdx2 = 0;                   // not used
    this.mValues1D[t].mFunction = SAM_FUNC_FONT_HEIGHT;
    return t;
};

// fCreateTextOffsetPoints(): simple helper function to create the 2D points that are needed when printing text next to a vector
// args:
//      from2Dpoint_idx -- the index to the "from" 2D point
//      to2Dpoint_idx   -- the index to the "to" 2D point
//      factor          -- a number in [0.0, 1.0] that says where the mean-point should be. 0.5 places it in the middle
//      quadrant        -- can take on 0,1,2, or 3 --> gives different quadrants: (x,y), (-x,y), (-x,-y), (x,-y)
// returns a struct with:
//      mean2D_idx      -- 2d point being the mean of to and from
//      normal2D_idx    -- 2d vector being almost the "normal" of (to-from)
SamIllustration3DObj.prototype.fCreateTextOffsetPoints = function(from2Dpoint_idx, to2Dpoint_idx, factor, quadrant)
{
    // create the point that is needed for text offset
    var from = this.mPoints2D[from2Dpoint_idx];
    var to   = this.mPoints2D[to2Dpoint_idx];
    var idx1D_00;
    var idx1D_01;

    // compute the "quadrant point" which is used to direct where the text should end up (when using fAddText())
    if(quadrant==0)
    {
        idx1D_00 = this.fAddFunctionOfTwo1DPoints(to.mValueIdx2, from.mValueIdx2, SAM_FUNC_SUB, false);         // +y
        idx1D_01 = this.fAddFunctionOfTwo1DPoints(from.mValueIdx1, to.mValueIdx1, SAM_FUNC_SUB, false);         // -x
    }
    else if(quadrant==1)            // this one works well!!
    {
        idx1D_00 = this.fAddFunctionOfTwo1DPoints(from.mValueIdx1, to.mValueIdx1, SAM_FUNC_SUB, false);         // -x
        idx1D_01 = this.fAddFunctionOfTwo1DPoints(to.mValueIdx2, from.mValueIdx2, SAM_FUNC_SUB, false);         // +y
    }
    else if(quadrant==2)
    {
        idx1D_00 = this.fAddFunctionOfTwo1DPoints(from.mValueIdx2, to.mValueIdx2, SAM_FUNC_SUB, false);         // -y
        idx1D_01 = this.fAddFunctionOfTwo1DPoints(to.mValueIdx1, from.mValueIdx1, SAM_FUNC_SUB, false);         // +x
    }
    else if(quadrant==3)            // this one works well!!
    {
        idx1D_00 = this.fAddFunctionOfTwo1DPoints(to.mValueIdx1, from.mValueIdx1, SAM_FUNC_SUB, false);         // +x
        idx1D_01 = this.fAddFunctionOfTwo1DPoints(from.mValueIdx2, to.mValueIdx2, SAM_FUNC_SUB, false);         // -y
    }
    else if(quadrant==4)            // not really a quadrant any longer, but this one is useful!
    {
        idx1D_00 = this.fAddFunctionOfTwo1DPoints(to.mValueIdx1, from.mValueIdx1, SAM_FUNC_SUB, false);         // +x
        idx1D_01 = this.fAddFunctionOfTwo1DPoints(to.mValueIdx2, from.mValueIdx2, SAM_FUNC_SUB, false);         // +y
    }
    var quad2D_idx = this.fAdd2DPoint(idx1D_00, idx1D_01);

    // compute mean of vector
    //   var idx1D_02 = this.fAddFunctionOfTwo1DPoints(from.mValueIdx1, to.mValueIdx1, SAM_FUNC_MEAN, false);
    //   var idx1D_03 = this.fAddFunctionOfTwo1DPoints(from.mValueIdx2, to.mValueIdx2, SAM_FUNC_MEAN, false);
    //   var mean2D_idx = this.fAdd2DPoint(idx1D_02, idx1D_03);
    //   return {mean2D_idx: mean2D_idx, quad2D_idx:quad2D_idx};

    var idx1D_02 = this.fAddFunctionOfTwo1DPoints(to.mValueIdx1, from.mValueIdx1, SAM_FUNC_SUB, false);     // x2-x1
    var idx1D_03 = this.fAddFunctionOfTwo1DPoints(to.mValueIdx2, from.mValueIdx2, SAM_FUNC_SUB, false);     // y2-y1
    var idx1D_04 = this.fAdd1DPoint(factor, false);                                                         // this is the factor used for linear interpolation between from and to
    var idx1D_05 = this.fAddFunctionOfTwo1DPoints(idx1D_02, idx1D_04, SAM_FUNC_MUL, false);                 // factor * (x2-x1)
    var idx1D_06 = this.fAddFunctionOfTwo1DPoints(idx1D_03, idx1D_04, SAM_FUNC_MUL, false);                 // factor * (y2-y1)
    var idx1D_07 = this.fAddFunctionOfTwo1DPoints(from.mValueIdx1, idx1D_05, SAM_FUNC_ADD, false);          // from_x + factor * (x2-x1)
    var idx1D_08 = this.fAddFunctionOfTwo1DPoints(from.mValueIdx2, idx1D_06, SAM_FUNC_ADD, false);          // from_y + factor * (y2-y1)
    var mean2D_idx = this.fAdd2DPoint(idx1D_07, idx1D_08);
    return {mean2D_idx: mean2D_idx, quad2D_idx:quad2D_idx};
};

/**
 * fRender2DCircle() -- render a possibly filled circle, either with radius in pixel coords or in paper coords
 * @param ctx
 * @param circle -- circle object, e.g., from this.mObjects[]
 */
SamIllustration3DObj.prototype.fRender2DCircle = function(ctx, circle)
{
    var canvas = this.mParentCanvas;
    var center = this.fGet2DPoint(circle.mCenterIdx);
    var radius = circle.mRadius;
    if(circle.mHasVariableRadius)
    {
        radius = this.fGet1DPointValue(circle.mRadius);
    }

    if(circle.mHasPixelRadius)
    {
        // render with radius in pixel coords
        samRenderCircle(canvas, ctx, center.x, center.y, radius, circle.mLineWidth, circle.mColor,
                        circle.mFillColor, circle.mIsFilled);
    }
    else
    {
        // render with radius in paper coords
        // convert radius from paper coords to pixel coords
        var radius_tmp_in_pixels = samToPixelCoord(canvas, radius, 0.0);
        var zero_tmp_in_pixels = samToPixelCoord(canvas, 0.0, 0.0);
        var radius_in_pixels = radius_tmp_in_pixels.x - zero_tmp_in_pixels.x;
        samRenderCircle(canvas, ctx, center.x, center.y, radius_in_pixels, circle.mLineWidth,  circle.mColor, circle.mFillColor, circle.mIsFilled);
    }

};

SamIllustration3DObj.prototype.fRender2DPolygon = function(ctx, polyidx)
{
    var poly = this.mObjects[polyidx];
    var canvas = this.mParentCanvas;
    var pixel_pos;
    var num_verts = poly.mVerticesIdxArray.length;
    var vidx;
    var pt;
    if(num_verts < 3) return;                           // no polygons with < 3 vertices

    vidx = poly.mVerticesIdxArray[0];
    pt = this.fGet2DPoint(vidx);
    pixel_pos = samToPixelCoord(canvas, pt.x, pt.y);
    ctx.beginPath();
    ctx.moveTo(pixel_pos.x, pixel_pos.y);
    for(var q=1; q < num_verts; q++)
    {
        vidx = poly.mVerticesIdxArray[q];
        pt = this.fGet2DPoint(vidx);
        pixel_pos = samToPixelCoord(canvas, pt.x, pt.y);
        ctx.lineTo(pixel_pos.x, pixel_pos.y);
    }
    ctx.closePath();
    if(poly.mIsFilled)
    {
        ctx.fillStyle = poly.mFillColor;
        ctx.fill();
    }
    if(poly.mLineWidth > 0.0)
    {
        ctx.lineWidth = poly.mLineWidth;
        ctx.strokeStyle = poly.mColor;
        ctx.stroke();
    }
};

SamIllustration3DObj.prototype.fRenderImage = function(ctx, img_idx)
{
    var img        = this.mObjects[img_idx];
    if(img.mImageObject == undefined || img.mImageObject.width <= 0 || img.mImageObject.height <= 0) return;  // image was not loaded yet

    var canvas     = this.mParentCanvas;
    var lower_left = this.fGet2DPoint(img.mPosition2DIdx);      // in paper coords
    var pos        = samToPixelCoord(canvas, lower_left.x, lower_left.y);
    var desired_width  = img.mWidthInPercentageOfCanvas  * canvas.width;
    var desired_height = img.mHeightInPercentageOfCanvas * canvas.height;
    ctx.save();                                         // save state on stack
    ctx.translate(pos.x, pos.y);
    //console.log("fRenderImage: scale: " + desired_width / img.mImageObject.width + ", " + desired_height / img.mImageObject.height);
    //console.log("fRenderImage: size: " + img.mImageObject.width + ", " + img.mImageObject.height);
    ctx.scale(desired_width / img.mImageObject.width, desired_height / img.mImageObject.height);
    ctx.drawImage(img.mImageObject, 0.0, 0.0);
    ctx.restore();                                      // restore state from stack
};

SamIllustration3DObj.prototype.fRenderTransformedImage = function(ctx, img_idx)
{
    var img         = this.mObjects[img_idx];
    var src_img     = this.mObjects[img.mSourceImageIndex1];
    if(src_img.mImageObject.width <= 0 || src_img.mImageObject.height <= 0) return;  // source image was not loaded yet

    var canvas     = this.mParentCanvas;
    var lower_left = this.fGet2DPoint(img.mPosition2DIdx);      // in paper coords
    var pos        = samToPixelCoord(canvas, lower_left.x, lower_left.y);
    var desired_width  = img.mWidthInPercentageOfCanvas  * canvas.width;
    var desired_height = img.mHeightInPercentageOfCanvas * canvas.height;

    // create a canvas that can act as "render target" so that we can put the source image there and the read it out
    var renderTargetCanvas    = document.createElement('canvas');
    renderTargetCanvas.width  = src_img.mImageObject.width;
    renderTargetCanvas.height = src_img.mImageObject.height;
    var rt_ctx = renderTargetCanvas.getContext('2d');
    rt_ctx.drawImage(src_img.mImageObject, 0, 0);
    var data = rt_ctx.getImageData(0, 0, src_img.mImageObject.width, src_img.mImageObject.height);

    var M_idx = img.mMatrix;
    var M =
        {m00:this.fGet1DPointValue(M_idx.m00), m01:this.fGet1DPointValue(M_idx.m01), m02:this.fGet1DPointValue(M_idx.m02),
         m10:this.fGet1DPointValue(M_idx.m10), m11:this.fGet1DPointValue(M_idx.m11), m12:this.fGet1DPointValue(M_idx.m12),
         m20:this.fGet1DPointValue(M_idx.m20), m21:this.fGet1DPointValue(M_idx.m21), m22:this.fGet1DPointValue(M_idx.m22)};

    // apply matrix to each pixel
    var r, g, b;
    for(var q=0; q < data.data.length; q++)
    {
        r = data.data[4*q];
        g = data.data[4*q+1];
        b = data.data[4*q+2];

        data.data[4*q+0] = M.m00*r + M.m01*g + M.m02*b;
        data.data[4*q+1] = M.m10*r + M.m11*g + M.m12*b;
        data.data[4*q+2] = M.m20*r + M.m21*g + M.m22*b;
    }
    rt_ctx.putImageData(data,0,0);
    ctx.save();                                         // save state on stack
    ctx.translate(pos.x, pos.y);
    ctx.scale(desired_width / src_img.mImageObject.width, desired_height / src_img.mImageObject.height);
    ctx.drawImage(renderTargetCanvas, 0.0, 0.0);
    ctx.restore();                                      // restore state from stack
};


// compute w1 * img1 + w2 * img2 + w3 * img3
SamIllustration3DObj.prototype.fRenderLinearCombinationOfImages = function(ctx, img_idx)
{
    var img          = this.mObjects[img_idx];
    var src_img1     = this.mObjects[img.mSourceImageIndex1];
    var src_img2     = this.mObjects[img.mSourceImageIndex2];
    var src_img3     = this.mObjects[img.mSourceImageIndex3];
    if(src_img1.mImageObject.width <= 0 || src_img1.mImageObject.height <= 0) return;  // source image was not loaded yet
    if(src_img2.mImageObject.width <= 0 || src_img2.mImageObject.height <= 0) return;
    if(src_img3.mImageObject.width <= 0 || src_img3.mImageObject.height <= 0) return;

    var canvas     = this.mParentCanvas;
    var lower_left = this.fGet2DPoint(img.mPosition2DIdx);      // in paper coords
    var pos        = samToPixelCoord(canvas, lower_left.x, lower_left.y);
    var desired_width  = img.mWidthInPercentageOfCanvas  * canvas.width;
    var desired_height = img.mHeightInPercentageOfCanvas * canvas.height;

    // create a canvas that can act as "render target" so that we can put the source image there and the read it out
    var renderTargetCanvas    = document.createElement('canvas');
    renderTargetCanvas.width  = src_img1.mImageObject.width;
    renderTargetCanvas.height = src_img1.mImageObject.height;
    var rt_ctx = renderTargetCanvas.getContext('2d');
    rt_ctx.drawImage(src_img1.mImageObject, 0, 0);
    var data1 = rt_ctx.getImageData(0, 0, src_img1.mImageObject.width, src_img1.mImageObject.height);
    rt_ctx.drawImage(src_img2.mImageObject, 0, 0);
    var data2 = rt_ctx.getImageData(0, 0, src_img2.mImageObject.width, src_img2.mImageObject.height);
    rt_ctx.drawImage(src_img3.mImageObject, 0, 0);
    var data3 = rt_ctx.getImageData(0, 0, src_img3.mImageObject.width, src_img3.mImageObject.height);

    // get weights
    var w1 = this.fGet1DPointValue(img.mImageWeightsIndices[0]);
    var w2 = this.fGet1DPointValue(img.mImageWeightsIndices[1]);
    var w3 = this.fGet1DPointValue(img.mImageWeightsIndices[2]);

    // transform the images into an new image
    // data2 and data3 has been normalized [0,1] using min and max values stored in img.mMinMaxImg2 and img.mMinMaxImg3
    var diff2 = img.mMinMaxImg2[1] - img.mMinMaxImg2[0]; // max - min
    var diff3 = img.mMinMaxImg3[1] - img.mMinMaxImg3[0]; // max - min
    var min2 = img.mMinMaxImg2[0] * 255;
    var min3 = img.mMinMaxImg3[0] * 255;

    // the values from the images are in [0,255], but since generated with Matlab, the min and max assume they are in [0,1], so that's the reason for the 255 factor + some optimziations
    for(var q=0; q < data1.data.length; q++)
    {
        data1.data[4*q+0] = data1.data[4*q+0] * w1 + (diff2 * data2.data[4*q+0] + min2) * w2 + (diff3 * data3.data[4*q+0] + min3) * w3;
        data1.data[4*q+1] = data1.data[4*q+1] * w1 + (diff2 * data2.data[4*q+1] + min2) * w2 + (diff3 * data3.data[4*q+1] + min3) * w3;
        data1.data[4*q+2] = data1.data[4*q+2] * w1 + (diff2 * data2.data[4*q+2] + min2) * w2 + (diff3 * data3.data[4*q+2] + min3) * w3;
    }

    rt_ctx.putImageData(data1,0,0);
    ctx.save();                                         // save state on stack
    ctx.translate(pos.x, pos.y);
    ctx.scale(desired_width / src_img1.mImageObject.width, desired_height / src_img1.mImageObject.height);
    ctx.drawImage(renderTargetCanvas, 0.0, 0.0);
    ctx.restore();                                      // restore state from stack
};


SamIllustration3DObj.prototype.fMakePixelEquationInvisible = function(eq_idx)
{
    var obj = this.mObjects[eq_idx];
    var div_name = this.mParentCanvas.id + "_equation_" + obj.mCanvasEquationID + "_";
    var e = document.getElementById(div_name);
    e.style.display = 'none';
};

SamIllustration3DObj.prototype.fRender2DPixelEquation = function(eq_idx)
{
    var obj = this.mObjects[eq_idx];
    var reference_pos = this.fGet2DPoint(obj.mReferencePointIdx);
    var wrt_text_pos  = this.fGet2DPoint(obj.mWrtToTextIdx);
    this.fRenderPixelEquation(eq_idx, reference_pos, wrt_text_pos);
};

SamIllustration3DObj.prototype.fRender3DPixelEquation = function(eq_idx)
{
    var obj = this.mObjects[eq_idx];
    var wrt = {};
    var start, end;
    switch(obj.mAlignmentType)
    {
        case SAM_EQUATION_ALIGN_TYPE_NORMAL:
            // need to compute quadrant based on projected points (i.e,. in 2D)
            var from = this.fGet2DProjectedPoint(obj.mFrom3DIdx);
            var to   = this.fGet2DProjectedPoint(obj.mTo3DIdx);
            if(obj.mQuadrant == 0)
            {
                wrt.x = to.y - from.y;
                wrt.y = from.x - to.x;
            }
            else if(obj.mQuadrant == 1)
            {
                wrt.x = from.x - to.x;
                wrt.y = to.y - from.y;
            }
            else if(obj.mQuadrant == 2)
            {
                wrt.x = from.y - to.y;
                wrt.y = to.x - from.x;
            }
            else if(obj.mQuadrant == 3)
            {
                wrt.x = to.x - from.x;
                wrt.y = from.y - to.y;
            }
            else if(obj.mQuadrant == 4)            // not really a quadrant any longer, but this one is useful!
            {
                wrt.x = to.x - from.x;
                wrt.y = to.y - from.y;
            }
            this.fRenderPixelEquation(eq_idx, this.fGet2DProjectedPoint(obj.mReferencePointIdx), wrt);
        break;
        case SAM_EQUATION_ALIGN_TYPE_WRT_TWO_1D_INDICES:
            wrt.x = this.fGet1DPointValue(obj.mWrtToText1DIdx_X);
            wrt.y = this.fGet1DPointValue(obj.mWrtToText1DIdx_Y);
            this.fRenderPixelEquation(eq_idx, this.fGet2DProjectedPoint(obj.mReferencePointIdx), wrt);
        break;
        case SAM_EQUATION_ALIGN_TYPE_AT_VECTOR_END_POINT:
            start = this.fGet2DProjectedPoint(obj.mStart3DIdx);
            end = this.fGet2DProjectedPoint(obj.mEnd3DIdx);
            this.fRender2DEquationAtEndPoint(eq_idx, start, end);
        break;
        case SAM_EQUATION_ALIGN_TYPE_WRT_LINE:
            start = this.fGet2DProjectedPoint(obj.mReferencePointIdx);
            end = this.fGet2DProjectedPoint(obj.mWrtToTextIdx);
            this.fRender2DEquationLineNoPop(obj, start, end);
        break;
    }
};

SamIllustration3DObj.prototype.fComputeEquationOffset = function(element, alignTextX, alignTextY, wrt_text_pos)
{
	const extra_margin_during_wrt_text = 4;
	var elemOffsetWidth = element.offsetWidth;
	var elemOffsetHeight = element.offsetHeight;
    var offsetX = 0;
    var offsetY = 0;
    const epsilon = 0.0000001;              // very important epsilon to avoid text jumping up and down when changing the camera position
    // Fix alignment x:
	if(alignTextX == "middle")      offsetX = -elemOffsetWidth*0.5;
	else if(alignTextX == "center") offsetX = -elemOffsetWidth*0.5;       // center and middle is the same...
	else if(alignTextX == "right")  offsetX = -elemOffsetWidth;
	else if(alignTextX == "wrt_to_text_point")
	{
		if(wrt_text_pos.x < epsilon) offsetX = -(elemOffsetWidth+extra_margin_during_wrt_text);    // The same as "right"
		else                     offsetX = +extra_margin_during_wrt_text;                        // The same as "left"
	}
	else if(alignTextX == "central_to_text_point")
    {
        if(Math.abs(wrt_text_pos.y) > 2.0 * Math.abs(wrt_text_pos.x)) offsetX = -elemOffsetWidth*0.5;  // same as "center"
        else if(wrt_text_pos.x < 0.0) offsetX = -(elemOffsetWidth+extra_margin_during_wrt_text);       // The same as "right"
		else                          offsetX = +extra_margin_during_wrt_text;                           // The same as "left"
    }

	// Fix alignment y:
	if(alignTextY == "middle")      offsetY = -elemOffsetHeight*0.5;
	else if(alignTextY == "center") offsetY = -elemOffsetHeight*0.5;      // center and middle is the same...
	else if(alignTextY == "bottom") offsetY = -elemOffsetHeight;
	else if (alignTextY == "wrt_to_text_point")
	{
		if(wrt_text_pos.y >= epsilon) offsetY = -(elemOffsetHeight+extra_margin_during_wrt_text); // the same as "bottom"
		else                      offsetY = +extra_margin_during_wrt_text;                      // the same as "top"
    }
    else if(alignTextY == "central_to_text_point")
    {
        if(Math.abs(wrt_text_pos.x) > 2.0 * Math.abs(wrt_text_pos.y)) offsetY = -elemOffsetHeight/2;    // same as "center"
		else if(wrt_text_pos.y >= 0.0) offsetY = -(elemOffsetHeight+extra_margin_during_wrt_text);        // the same as "bottom"
		else                           offsetY = +extra_margin_during_wrt_text;                             // the same as "top"
    }
    return {x:offsetX, y:offsetY*1.33333};      // times 1.33333 to convert from point to pixels
};

SamIllustration3DObj.prototype.fRenderPixelEquation = function(eq_idx, reference_pos, wrt_text_pos)
{
    var obj = this.mObjects[eq_idx];
    var canvas = this.mParentCanvas;

    var div_name = this.mParentCanvas.id + "_equation_" + obj.mCanvasEquationID + "_";
    var e = document.getElementById(div_name);

    e.style.display = '';           // Make visible first (otherwise we will not know how big it is).

    var pixel_position = samToPixelCoordEquations(canvas, reference_pos.x, reference_pos.y);
    var pixel_addon = this.fGet2DPoint(obj.mPixelAddonIdx);

    pixel_position.x += pixel_addon.x;
    pixel_position.y -= pixel_addon.y;      // changed to negative Y since, we the HTML canvas has Y down, and we have it up!

    var offset = this.fComputeEquationOffset(e, obj.mAlignTextX, obj.mAlignTextY, wrt_text_pos);
    pixel_position.x += offset.x;
    pixel_position.y += offset.y;

    e.style.left = Math.round(pixel_position.x);
    e.style.top = Math.round(pixel_position.y);
};

SamIllustration3DObj.prototype.fComputeEquationPositionAtEndPoint = function(canvas, eq_obj, eq_width, eq_height, startpoint2D, endpoint2D)
{
    // do all computations in pixel coordinates
    var M = {x:0.0, y:0.0};
    var A = samToPixelCoordEquations(canvas, startpoint2D.x, startpoint2D.y);     // to pixel coords
    var B = samToPixelCoordEquations(canvas, endpoint2D.x, endpoint2D.y);

    var N = {x: (B.x - A.x), y: (B.y - A.y)};
    var len = Math.sqrt(N.x*N.x + N.y*N.y);

    var pi = Math.PI;
    var pi_2 = pi * 0.5;
    var angle = Math.atan2(N.y, N.x);
    var offset0 = {x:0.0, y:0.0};
    var offset1 = {x:0.0, y:0.0};

    var ang45 = Math.abs(angle) / pi;
    if(ang45 > 0.5) ang45 -=0.5;                            // in [0, 0.5], where 0.25 is 45 deg
    ang45 *= 2.0;                                           // in [0,1]  (0.5 = 45 deg)
    if(ang45 <= 0.5) ang45 *= 2.0;
    else             ang45 = 2.0 * (1.0 - ang45);

    // TODO: take into account the retina factor here?? (since in pixel coords)
    var angle45_boost = (ang45 * Math.sqrt(eq_width * eq_width + eq_height * eq_height) * 0.25 + 1.0);

    if(angle >= 0.0 && angle < pi_2)                                    // quad 0
    {
        angle = angle / pi_2;    // in [0,1]
        offset0 = {x:eq_width* 0.5 + eq_height*0.5, y:0};
        offset1 = {x:0, y:eq_height};
    }
    else if(angle >= -pi_2 && angle < 0.0)                  // quad 1
    {
        angle = -angle / pi_2;    // in [0,1]
        offset0 = {x:eq_width* 0.5 + eq_height*0.5, y:0};
        offset1 = {x:0, y: -eq_height};
    }
    else if(angle >= pi_2 && angle <= pi)                                    // quad 2
    {
        angle = 1.0 - (angle - pi_2) / pi_2;    // in [0,1]
        offset0 = {x:-eq_width*0.5 - eq_height*0.5, y:0};
        offset1 = {x:0, y:eq_height};
    }
    else                                                                // quad 3
    {
        angle = 1.0 - (-angle - pi_2) / pi_2;    // in [0,1]
        offset0 = {x:-eq_width*0.5 - eq_height*0.5, y:0};
        offset1 = {x:0, y: -eq_height};
    }


    M.x = ((1.0 - angle) * offset0.x + angle * offset1.x) *  eq_obj.mRadiusFactor;
    M.y = ((1.0 - angle) * offset0.y + angle * offset1.y) *  eq_obj.mRadiusFactor;

    M.x += B.x;
    M.y += B.y;

    M.x -= eq_width * 0.5;
    M.y -= eq_height * 0.5;


    if(len > 0.0)
    {
        M.x += angle45_boost * N.x / len;   // move outwards the normal close to 45 degrees to get better positioning
        M.y += angle45_boost * N.y / len;
    }
    return {x:M.x, y:M.y};

};

SamIllustration3DObj.prototype.fRender2DEquationAtEndPoint = function(eq_idx,  startpoint2D, endpoint2D)
{
    var obj = this.mObjects[eq_idx];
    var canvas = this.mParentCanvas;
    var div_name = this.mParentCanvas.id + "_equation_" + obj.mCanvasEquationID + "_";
    var e = document.getElementById(div_name);
    e.style.display = '';           // Make visible first (otherwise we will not know how big it is).
    var w = e.offsetWidth;
    var h = e.offsetHeight;

    var pixel_position = this.fComputeEquationPositionAtEndPoint(canvas, obj, w, h, startpoint2D, endpoint2D);

    e.style.left = Math.round(pixel_position.x);
    e.style.top = Math.round(pixel_position.y);

};

SamIllustration3DObj.prototype.fComputeEquationPositionAngleNoPop = function(canvas, eq_obj, eq_width, eq_height, center2D, point2D_0, point2D_1)
{
    // do all computations in pixel coordinates
    var M = {x:0.0, y:0.0};

    var R_eq = eq_obj.mRadiusFactor * Math.sqrt(eq_width * eq_width + eq_height * eq_height) * 0.5;      // "radius" of the equation
    var R0 = samToPixelCoordEquations(canvas, 0.0, 0.0);
    var R1 = samToPixelCoordEquations(canvas, eq_obj.mRadius, 0.0);
    var R = R1.x - R0.x;
    R += R_eq;
    // C = center point, A = other point 1, B = other point 2
    var C = center2D;
    var A = point2D_0;
    var B = point2D_1;
    A = samToPixelCoordEquations(canvas, A.x, A.y);     // to pixel coords
    B = samToPixelCoordEquations(canvas, B.x, B.y);
    C = samToPixelCoordEquations(canvas, C.x, C.y);

    A.x -= C.x; A.y -= C.y;     // A-C
    len = Math.sqrt(A.x*A.x + A.y* A.y);
    A.x /= len; A.y /= len;     // normalize

    B.x -= C.x; B.y -= C.y;     // B-C
    len = Math.sqrt(B.x*B.x + B.y* B.y);
    B.x /= len; B.y /= len;     // normalize

    M.x  = A.x + B.x; M.y = A.y + B.y;
    len = Math.sqrt(M.x* M.x + M.y* M.y);
    if(len > 0.0)
    {
        M.x = R * M.x / len + C.x;         // normalize, then times R + C
        M.y = R * M.y / len + C.y;
    }

    M.x -= eq_width * 0.5;         // centering
    M.y -= eq_height * 0.5;

    return {x:M.x, y:M.y};
};

SamIllustration3DObj.prototype.fComputeEquationPositionLineNoPop = function(canvas, eq_obj, eq_width, eq_height, point2D_0, point2D_1)
{
    var len, A, B, C, R;

    // do all computations in pixel coordinates
    var M = {x:0.0, y:0.0};
    A = point2D_0;
    B = point2D_1;
    A = samToPixelCoordEquations(canvas, A.x, A.y);     // to pixel coords
    B = samToPixelCoordEquations(canvas, B.x, B.y);

    var factor = eq_obj.mInterpolationFactor;
    var D = {x: (B.x - A.x), y: (B.y - A.y)};
    var N = {x: -D.y, y: D.x};                              // normal
    len = Math.sqrt(N.x*N.x + N.y*N.y);

    var pi = Math.PI;
    var pi_2 = pi * 0.5;
    var angle = Math.atan2(D.y, D.x);
    var offset0 = {x:0.0, y:0.0};
    var offset1 = {x:0.0, y:0.0};

    var ang45 = Math.abs(angle) / pi;
    if(ang45 > 0.5) ang45 -=0.5;                            // in [0, 0.5], where 0.25 is 45 deg
    ang45 *= 2.0;                                           // in [0,1]  (0.5 = 45 deg)
    if(ang45 <= 0.5) ang45 *= 2.0;
    else             ang45 = 2.0 * (1.0 - ang45);

    // TODO: take into account the retina factor here?? (since in pixel coords)
    var angle45_boost = (ang45 * Math.sqrt(eq_width * eq_width + eq_height * eq_height) * 0.25 + 1.0) * eq_obj.mRadiusFactor;

    if(angle >= 0.0 && angle < pi_2)                                    // quad 0
    {
        angle = angle / pi_2;    // in [0,1]
        offset0 = {x:-eq_width  * 0.5, y:+eq_height * 0.5};
        offset1 = {x:-eq_width - eq_height*0.5, y:-eq_height * 0.5};
    }
    else if(angle >= -pi_2 && angle < 0.0)                              // quad 1
    {
        angle = -angle / pi_2;    // in [0,1]
        offset0 = {x:-eq_width * 0.5, y:+eq_height * 0.5};              // same as offset0 in quad 0
        offset1 = {x:eq_height * 0.5, y:-eq_height * 0.5};
    }
    else if(angle >= pi_2 && angle <= pi)                                    // quad 2
    {
        angle = 1.0 - (angle - pi_2) / pi_2;    // in [0,1]
        offset0 = {x:-eq_width  * 0.5, y:-eq_height * 1.5};
        offset1 = {x:-eq_width - eq_height*0.5, y:-eq_height * 0.5};             // same as offset1 in quad 0
    }
    else                                                                // quad 3
    {
        angle = 1.0 - (-angle - pi_2) / pi_2;    // in [0,1]
        offset0 = {x:-eq_width  * 0.5, y:-eq_height * 1.5};             // same as in quad 2
        offset1 = {x:eq_height*0.5, y:-eq_height * 0.5};    // same as in quad 1
    }

    M.x = (1.0 - angle) * offset0.x + angle * offset1.x;
    M.y = (1.0 - angle) * offset0.y + angle * offset1.y;

    M.x += D.x * factor + A.x;              // place on interpolated position between A and B
    M.y += D.y * factor + A.y;

    if(len > 0.0)
    {
        M.x += angle45_boost * N.x / len;   // move outwards the normal close to 45 degrees to get better positioning
        M.y += angle45_boost * N.y / len;
    }

    return {x:M.x, y:M.y};
};


SamIllustration3DObj.prototype.fRender2DEquationLineNoPop = function(obj, P0, P1)
{
    var canvas = this.mParentCanvas;
    var div_name = this.mParentCanvas.id + "_equation_" + obj.mCanvasEquationID + "_";
    var e = document.getElementById(div_name);
    e.style.display = '';                       // Make visible first (otherwise we will not know how big it is).
    var w = e.offsetWidth;
    var h = e.offsetHeight;

    var pixel_position = this.fComputeEquationPositionLineNoPop(canvas, obj, w, h, P0, P1);

    e.style.left = Math.round(pixel_position.x);
    e.style.top  = Math.round(pixel_position.y);
}

SamIllustration3DObj.prototype.fRender2DEquationAngleNoPop = function(obj, C, P1, P2)
{
    var canvas = this.mParentCanvas;
    var div_name = this.mParentCanvas.id + "_equation_" + obj.mCanvasEquationID + "_";
    var e = document.getElementById(div_name);
    e.style.display = '';                       // Make visible first (otherwise we will not know how big it is).
    var w = e.offsetWidth;
    var h = e.offsetHeight;

    var pixel_position = this.fComputeEquationPositionAngleNoPop(canvas, obj, w, h, C, P1, P2);

    e.style.left = Math.round(pixel_position.x);
    e.style.top  = Math.round(pixel_position.y);
};

SamIllustration3DObj.prototype.fRender2DPixelEquationNoPop = function(eq_idx)
{
    var obj = this.mObjects[eq_idx];
    var P0, P1;
    if(obj.mAlignmentType == SAM_EQUATION_ALIGN_TYPE_ANGLE)
    {
        var center2D = this.fGet2DPoint(obj.mReferencePointIdx);    // reuse
        P0 = this.fGet2DPoint(obj.mWrtToTextIdx);                   // reuse
        P1 = this.fGet2DPoint(obj.mPixelAddonIdx);                  // reuse
        this.fRender2DEquationAngleNoPop(obj, center2D, P0, P1);
    }
    else if(obj.mAlignmentType == SAM_EQUATION_ALIGN_TYPE_WRT_LINE)
    {
        P0 = this.fGet2DPoint(obj.mReferencePointIdx);              // reuse
        P1 = this.fGet2DPoint(obj.mWrtToTextIdx);                   // reuse
        this.fRender2DEquationLineNoPop(obj, P0, P1);
    }
};

SamIllustration3DObj.prototype.fRenderAnimated2DEquationNoPop = function(anim_obj, obj1, obj2, t)
{
    var canvas = this.mParentCanvas;
    var div_name = this.mParentCanvas.id + "_equation_" + anim_obj.mAnimatedEquationID + "_";
    var e = document.getElementById(div_name);
    e.style.display = '';                       // Make visible first (otherwise we will not know how big it is).
    var w = e.offsetWidth;
    var h = e.offsetHeight;

    var P0_1, P1_1, P0_2, P1_2, C_1, C_2, pixel_position1, pixel_position2;

    if(obj1.mAlignmentType == SAM_EQUATION_ALIGN_TYPE_ANGLE)
    {
        C_1  = this.fGet2DPoint(obj1.mReferencePointIdx);    // reuse
        P0_1 = this.fGet2DPoint(obj1.mWrtToTextIdx);        // reuse
        P1_1 = this.fGet2DPoint(obj1.mPixelAddonIdx);       // reuse
        C_2  = this.fGet2DPoint(obj2.mReferencePointIdx);    // reuse
        P0_2 = this.fGet2DPoint(obj2.mWrtToTextIdx);        // reuse
        P1_2 = this.fGet2DPoint(obj2.mPixelAddonIdx);       // reuse
        pixel_position1 = this.fComputeEquationPositionAngleNoPop(canvas, obj1, w, h, C_1, P0_1, P1_1);
        pixel_position2 = this.fComputeEquationPositionAngleNoPop(canvas, obj2, w, h, C_2, P0_2, P1_2);
    }
    else if(obj1.mAlignmentType == SAM_EQUATION_ALIGN_TYPE_WRT_LINE)
    {
        P0_1 = this.fGet2DPoint(obj1.mReferencePointIdx);   // reuse
        P1_1 = this.fGet2DPoint(obj1.mWrtToTextIdx);        // reuse
        P0_2 = this.fGet2DPoint(obj2.mReferencePointIdx);   // reuse
        P1_2 = this.fGet2DPoint(obj2.mWrtToTextIdx);        // reuse
        pixel_position1 = this.fComputeEquationPositionLineNoPop(canvas, obj1, w, h, P0_1, P1_1);
        pixel_position2 = this.fComputeEquationPositionLineNoPop(canvas, obj2, w, h, P0_2, P1_2);
    }

    var anim_x = (1.0 - t) * pixel_position1.x + t * pixel_position2.x;
    var anim_y = (1.0 - t) * pixel_position1.y + t * pixel_position2.y;
    e.style.left = Math.round(anim_x);
    e.style.top  = Math.round(anim_y);
};

SamIllustration3DObj.prototype.fRenderAnimated3DEquationNoPop = function(anim_obj, obj1, obj2, t)
{
    var canvas = this.mParentCanvas;
    var div_name = this.mParentCanvas.id + "_equation_" + anim_obj.mAnimatedEquationID + "_";
    var e = document.getElementById(div_name);
    e.style.display = '';                       // Make visible first (otherwise we will not know how big it is).
    var w = e.offsetWidth;
    var h = e.offsetHeight;

    var P0_1, P1_1, P0_2, P1_2, C_1, C_2, pixel_position1, pixel_position2;

    if(obj1.mAlignmentType == SAM_EQUATION_ALIGN_TYPE_ANGLE)
    {
        C_1  = this.fGet2DProjectedPoint(obj1.mReferencePointIdx);    // reuse
        P0_1 = this.fGet2DProjectedPoint(obj1.mWrtToTextIdx);        // reuse
        P1_1 = this.fGet2DProjectedPoint(obj1.mPixelAddonIdx);       // reuse
        C_2  = this.fGet2DProjectedPoint(obj2.mReferencePointIdx);    // reuse
        P0_2 = this.fGet2DProjectedPoint(obj2.mWrtToTextIdx);        // reuse
        P1_2 = this.fGet2DProjectedPoint(obj2.mPixelAddonIdx);       // reuse
        pixel_position1 = this.fComputeEquationPositionAngleNoPop(canvas, obj1, w, h, C_1, P0_1, P1_1);
        pixel_position2 = this.fComputeEquationPositionAngleNoPop(canvas, obj2, w, h, C_2, P0_2, P1_2);
    }
    else if(obj1.mAlignmentType == SAM_EQUATION_ALIGN_TYPE_WRT_LINE)
    {
        P0_1 = this.fGet2DProjectedPoint(obj1.mReferencePointIdx);   // reuse
        P1_1 = this.fGet2DProjectedPoint(obj1.mWrtToTextIdx);        // reuse
        P0_2 = this.fGet2DProjectedPoint(obj2.mReferencePointIdx);   // reuse
        P1_2 = this.fGet2DProjectedPoint(obj2.mWrtToTextIdx);        // reuse
        pixel_position1 = this.fComputeEquationPositionLineNoPop(canvas, obj1, w, h, P0_1, P1_1);
        pixel_position2 = this.fComputeEquationPositionLineNoPop(canvas, obj2, w, h, P0_2, P1_2);
    }

    var anim_x = (1.0 - t) * pixel_position1.x + t * pixel_position2.x;
    var anim_y = (1.0 - t) * pixel_position1.y + t * pixel_position2.y;
    e.style.left = Math.round(anim_x);
    e.style.top  = Math.round(anim_y);
};



SamIllustration3DObj.prototype.fRenderAnimated2DEquation = function(anim_obj, obj0, obj1, t)
{
    if(obj1.mAlignmentType == SAM_EQUATION_ALIGN_TYPE_WRT_LINE || obj1.mAlignmentType == SAM_EQUATION_ALIGN_TYPE_ANGLE)
    {
        this.fRenderAnimated2DEquationNoPop(anim_obj, obj0, obj1, t);
        return
    }

    var canvas = this.mParentCanvas;
    var div_name = this.mParentCanvas.id + "_equation_" + anim_obj.mAnimatedEquationID + "_";
    var e = document.getElementById(div_name);
    e.style.display = '';                       // Make visible first (otherwise we will not know how big it is).
    var w = e.offsetWidth;
    var h = e.offsetHeight;
    var pixel_position0, pixel_position1;


    if(obj1.mAlignmentType == SAM_EQUATION_ALIGN_TYPE_AT_VECTOR_END_POINT)
    {
        var endpoint2D_0   = this.fGet2DPoint(obj0.mReferencePointIdx);
        var startpoint2D_0 = this.fGet2DPoint(obj0.mWrtToTextIdx);
        var endpoint2D_1   = this.fGet2DPoint(obj1.mReferencePointIdx);
        var startpoint2D_1 = this.fGet2DPoint(obj1.mWrtToTextIdx);

        pixel_position0 = this.fComputeEquationPositionAtEndPoint(canvas, obj0, w, h, startpoint2D_0, endpoint2D_0);
        pixel_position1 = this.fComputeEquationPositionAtEndPoint(canvas, obj1, w, h, startpoint2D_1, endpoint2D_1);

        var anim_x = (1.0 - t) * pixel_position0.x + t * pixel_position1.x;
        var anim_y = (1.0 - t) * pixel_position0.y + t * pixel_position1.y;

        e.style.left = Math.round(anim_x);
        e.style.top  = Math.round(anim_y);
    }
    else    // TODO: should clean up this code, so that it is done similar to the if(){} above
    {
        var one_minus_t = 1.0 - t;
        var reference_pos1 = this.fGet2DPoint(obj0.mReferencePointIdx);
        var reference_pos2 = this.fGet2DPoint(obj1.mReferencePointIdx);
        var wrt_text_pos1  = this.fGet2DPoint(obj0.mWrtToTextIdx);
        var wrt_text_pos2  = this.fGet2DPoint(obj1.mWrtToTextIdx);

        pixel_position0 = samToPixelCoordEquations(this.mParentCanvas, reference_pos1.x, reference_pos1.y);
        pixel_position1 = samToPixelCoordEquations(this.mParentCanvas, reference_pos2.x, reference_pos2.y);

        var pixel_addon1 = this.fGet2DPoint(obj0.mPixelAddonIdx);
        var pixel_addon2 = this.fGet2DPoint(obj1.mPixelAddonIdx);

        pixel_position0.x += pixel_addon1.x;
        pixel_position0.y -= pixel_addon1.y;
        pixel_position1.x += pixel_addon2.x;
        pixel_position1.y -= pixel_addon2.y;

        var pixel_pos_animated = {};
        pixel_pos_animated.x = one_minus_t * pixel_position0.x + t * pixel_position1.x;
        pixel_pos_animated.y = one_minus_t * pixel_position0.y + t * pixel_position1.y;
        var wrt_to_pos_animated = {};
        wrt_to_pos_animated.x = one_minus_t * wrt_text_pos1.x + t * wrt_text_pos2.x;
        wrt_to_pos_animated.y = one_minus_t * wrt_text_pos1.y + t * wrt_text_pos2.y;

        // Note: only basing this on the alignment of the first object.. cannot interpolate from LEFT to WRT_TO_TEXT_POINT etc... /TAM
        var offset = this.fComputeEquationOffset(e, obj0.mAlignTextX, obj0.mAlignTextY, wrt_to_pos_animated);
        pixel_pos_animated.x += offset.x;
        pixel_pos_animated.y += offset.y;

        // animate the position of the latex box.
        // We use the point with the smallest ID as the one to harbor the animation
        e.style.left = Math.round(pixel_pos_animated.x);
        e.style.top = Math.round(pixel_pos_animated.y);
    }
};
