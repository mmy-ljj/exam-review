///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Ström, Kalle Åström, and Tomas Akenine-Möller
///////////////////////////////////////////////////////////////////////////////////////////////
// init functions for this chapter...

//==============================================================================
// Find the eigenvalue example with a non-symmetric matrix
//================================================================================
function fCH10_InitSimpleVectorMappingEigenCanvas(figure_number_string, video_link_string)
{
    const radius = 0.25;
    const radius_factor_for_text = 1.2;
    var canvas;
    var illustration;

    canvas = document.getElementById("simple_vector_mapping_eigen");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.25, -1.25, +1.25, +1.25, true, -1.0, -1.0, 1.0, 1.0, 1.0);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.5;
    illustration.mSquareSize = 0.25;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);


    var p1_idx = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var p2_idx = illustration.fLazyAdd2DPoint(0.3, 0.1, true); // U
//    var p3_idx = illustration.fLazyAdd2DPoint(1.0, 0.0, false); // V
//    var p4_idx = illustration.fLazyAdd2DPoint(0.8, 0.2, false); // W
//    var outside_left = illustration.fLazyAdd2DPoint(-2.0, 0.0, false);
//    var outside_right = illustration.fLazyAdd2DPoint(2.0, 0.0, false);

    var e1_coord = illustration.fLazyAdd2DPoint(1.05, -0.05, false);
    var e2_coord = illustration.fLazyAdd2DPoint(-0.05, 1.05, false);


    var a00 = illustration.fAdd1DPoint(     8.0/3.0, false);
    var a01 = illustration.fAdd1DPoint(    -1.0/3.0, false);
    var a10 = illustration.fAdd1DPoint(    -2.0/3.0, false);
    var a11 = illustration.fAdd1DPoint(     7.0/3.0, false);

    var A_2x2 = { m00: a00, m01: a01, 
                  m10: a10, m11: a11};

    var p4_idx = illustration.fMultiplyMatrixByVector2D(A_2x2, p2_idx);


    // the following two points are used to position "[u,v]": the points are located a little further out than the arc end points
    //var p5_idx =   // not used
    illustration.fCreate2DPointFromLineSegment(p1_idx, p2_idx, radius*radius_factor_for_text);
    //var p6_idx = // not used
    // illustration.fCreate2DPointFromLineSegment(p1_idx, p3_idx, radius*radius_factor_for_text);


    illustration.fAdd2DLine(p1_idx, p2_idx, RED_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p1_idx, p4_idx, HIGHLIGHT_VECTOR_COLOR, 4, true, false, 1.0, 0.0);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(0, p1_idx, p2_idx, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, p1_idx, p4_idx, 1.0);

    illustration.fAddPixelEquation(e1_coord, e1_coord, zero_offset, 2, "right", "top");
    illustration.fAddPixelEquation(e2_coord, e2_coord, zero_offset, 3, "right", "top");

    // render determinant to the left

    var F_of_x_1D_indices = illustration.fGet1DIndicesFrom2DPoint(p4_idx);
    var x_1D_indices = illustration.fGet1DIndicesFrom2DPoint(p2_idx);

    var Fx_square = illustration.fAddFunctionOfTwo1DPoints(F_of_x_1D_indices.x, F_of_x_1D_indices.x, SAM_FUNC_MUL, false);
    var Fy_square = illustration.fAddFunctionOfTwo1DPoints(F_of_x_1D_indices.y, F_of_x_1D_indices.y, SAM_FUNC_MUL, false);
    var F_x2_plus_y2 = illustration.fAddFunctionOfTwo1DPoints(Fx_square, Fy_square, SAM_FUNC_ADD, false);
    var F_abs = illustration.fAddFunctionOfTwo1DPoints(F_x2_plus_y2, F_x2_plus_y2, SAM_FUNC_SQRT, false);


    var x_square = illustration.fAddFunctionOfTwo1DPoints(x_1D_indices.x, x_1D_indices.x, SAM_FUNC_MUL, false);
    var y_square = illustration.fAddFunctionOfTwo1DPoints(x_1D_indices.y, x_1D_indices.y, SAM_FUNC_MUL, false);
    var x2_plus_y2 = illustration.fAddFunctionOfTwo1DPoints(x_square, y_square, SAM_FUNC_ADD, false);
    var v_abs = illustration.fAddFunctionOfTwo1DPoints(x2_plus_y2, x2_plus_y2, SAM_FUNC_SQRT, false);
    var det_vi_ska_printa = illustration.fAddFunctionOfTwo1DPoints(F_abs, v_abs, SAM_FUNC_DIV, false);


    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(-0.85,-0.95,false));

    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 4, det_vi_ska_printa, 2);

}

//==============================================================================
// Find the eigenvalue example with a non-symmetric matrix
//================================================================================
function fCH10_InitSimpleVectorMappingEigenIICanvas(figure_number_string, video_link_string)
{
    const radius = 0.25;
    const radius_factor_for_text = 1.2;
    var canvas;
    var illustration;

    canvas = document.getElementById("simple_vector_mapping_eigen_II");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -10.0, -9.0, +10.0, +9.0, true, -8.0, -8.0, 8.0, 8.0, 1.0);   // coord space etc.
//    illustration = new SamIllustration3DObj(canvas, -15.0, -15.0, +15.0, +15.0, true, -12.0, -12.0, 12.0, 12.0, 1.0);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.75;
    illustration.mGridSize = 1.0;
    illustration.mSquareSize = 1.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var p1_idx = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var p2_idx = illustration.fLazyAdd2DPoint(1.2, 0.4, true); // U

//    var e1_coord = illustration.fLazyAdd2DPoint(1.05, -0.05, false);
//    var e2_coord = illustration.fLazyAdd2DPoint(-0.05, 1.05, false);


    var a00 = illustration.fAdd1DPoint(     5.0/2.0, false);
    var a01 = illustration.fAdd1DPoint(    -3.0/4.0, false);
    var a10 = illustration.fAdd1DPoint(     2.0, false);
    var a11 = illustration.fAdd1DPoint(     0.0, false);

    var A_2x2 = { m00: a00, m01: a01, 
                  m10: a10, m11: a11};

    var p4_idx = illustration.fMultiplyMatrixByVector2D(A_2x2, p2_idx);


    // the following two points are used to position "[u,v]": the points are located a little further out than the arc end points
    //var p5_idx =   // not used
    illustration.fCreate2DPointFromLineSegment(p1_idx, p2_idx, radius*radius_factor_for_text);
    //var p6_idx = // not used
    // illustration.fCreate2DPointFromLineSegment(p1_idx, p3_idx, radius*radius_factor_for_text);


    illustration.fAdd2DLine(p1_idx, p2_idx, RED_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p1_idx, p4_idx, HIGHLIGHT_VECTOR_COLOR, 4, true, false, 1.0, 0.0);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(0, p1_idx, p2_idx, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, p1_idx, p4_idx, 1.0);
//    illustration.fAddPixelEquation(e1_coord, e1_coord, zero_offset, 2, "right", "top");
//    illustration.fAddPixelEquation(e2_coord, e2_coord, zero_offset, 3, "right", "top");

    // render determinant to the left

    var F_of_x_1D_indices = illustration.fGet1DIndicesFrom2DPoint(p4_idx);
    var x_1D_indices = illustration.fGet1DIndicesFrom2DPoint(p2_idx);

    var Fx_square = illustration.fAddFunctionOfTwo1DPoints(F_of_x_1D_indices.x, F_of_x_1D_indices.x, SAM_FUNC_MUL, false);
    var Fy_square = illustration.fAddFunctionOfTwo1DPoints(F_of_x_1D_indices.y, F_of_x_1D_indices.y, SAM_FUNC_MUL, false);
    var F_x2_plus_y2 = illustration.fAddFunctionOfTwo1DPoints(Fx_square, Fy_square, SAM_FUNC_ADD, false);
    var F_abs = illustration.fAddFunctionOfTwo1DPoints(F_x2_plus_y2, F_x2_plus_y2, SAM_FUNC_SQRT, false);


    var x_square = illustration.fAddFunctionOfTwo1DPoints(x_1D_indices.x, x_1D_indices.x, SAM_FUNC_MUL, false);
    var y_square = illustration.fAddFunctionOfTwo1DPoints(x_1D_indices.y, x_1D_indices.y, SAM_FUNC_MUL, false);
    var x2_plus_y2 = illustration.fAddFunctionOfTwo1DPoints(x_square, y_square, SAM_FUNC_ADD, false);
    var v_abs = illustration.fAddFunctionOfTwo1DPoints(x2_plus_y2, x2_plus_y2, SAM_FUNC_SQRT, false);
    var det_vi_ska_printa = illustration.fAddFunctionOfTwo1DPoints(F_abs, v_abs, SAM_FUNC_DIV, false);


// TODO JACOB: I commented out this line, because it causes a number of fiures not to render. The 4 on the second line should be an equation index, but you only have two equations in the tex file. /TAM
//    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(-0.85,-0.95,false));
//    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 4, det_vi_ska_printa, 2);
}

//==============================================================================
// Find the eigenvalue example with a non-symmetric matrix
//================================================================================
function fCH10_InitSimpleVectorMappingEigen2Canvas(figure_number_string, video_link_string)
{
    const radius = 0.25;
    const radius_factor_for_text = 1.2;
    var canvas;
    var illustration;

    canvas = document.getElementById("simple_vector_mapping_eigen_2");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

//    illustration = new SamIllustration3DObj(canvas, -1.25, -1.25, +1.25, +1.25, true, -1.0, -1.0, 1.0, 1.0, 1.0);   // coord space etc.
    illustration = new SamIllustration3DObj(canvas, -2.5, -2.5, +2.5, +2.5, true, -2.0, -2.0, 2.0, 2.0, 1.0);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;

    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 1.0;
    illustration.mSquareSize = 0.25;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var origin = illustration.fLazyAdd2DPoint(0.0, 0.0, false);

    // Red vector handle automatically normalizes every time
    // we press the mouse button
    var red_vector_handle = illustration.fLazyAddNorm2DPoint(0.9486832981, 0.316227766, true); 

    // Red vector is a normalized version of red vector handle.
    // This one is important since normalization of red vector handle
    // only happens when we press the mouse button, but we need 
    // something that is normalized all the time. 
    var red_vector = illustration.fCreateNormalized2DVector(red_vector_handle);

    var e1_coord = illustration.fLazyAdd2DPoint(1.05, -0.05, false);
    var e2_coord = illustration.fLazyAdd2DPoint(-0.05, 1.05, false);

    var a00 = illustration.fAdd1DPoint(     8.0/10.0, false);
    var a01 = illustration.fAdd1DPoint(     6.0/10.0, false);
    var a10 = illustration.fAdd1DPoint(     6.0/10.0, false);
    var a11 = illustration.fAdd1DPoint(     17.0/10.0, false);

    var A_2x2 = { m00: a00, m01: a01, 
                  m10: a10, m11: a11};

    var p4_idx = illustration.fMultiplyMatrixByVector2D(A_2x2, red_vector);


    illustration.fAdd2DCircle(origin, 1, 1, GRAY_COLOR, GRAY_COLOR, false);

    // the following two points are used to position "[u,v]": the points are located a little further out than the arc end points
    //var p5_idx =   // not used
    illustration.fCreate2DPointFromLineSegment(origin, red_vector, radius*radius_factor_for_text);
    //var p6_idx = // not used
    // illustration.fCreate2DPointFromLineSegment(origin, p3_idx, radius*radius_factor_for_text);


    illustration.fAdd2DLine(origin, red_vector, RED_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(origin, p4_idx, HIGHLIGHT_VECTOR_COLOR, 4, true, false, 1.0, 0.0);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var offset_idxs_00 = illustration.fCreateTextOffsetPoints(origin, red_vector, 1.0, 1);
    illustration.fAddPixelEquation(offset_idxs_00.mean2D_idx, offset_idxs_00.quad2D_idx, zero_offset, 0, "wrt_to_text_point", "wrt_to_text_point");
    var offset_idxs_02 = illustration.fCreateTextOffsetPoints(origin, p4_idx, 1.2, 0);
    illustration.fAddPixelEquation(offset_idxs_02.mean2D_idx, offset_idxs_02.quad2D_idx, zero_offset, 1, "wrt_to_text_point", "wrt_to_text_point");

//    illustration.fAddPixelEquation(e1_coord, e1_coord, zero_offset, 2, "right", "top");
//    illustration.fAddPixelEquation(e2_coord, e2_coord, zero_offset, 3, "right", "top");

}

function fCH10_InitSimpleRotateMappingEigenCanvas(figure_number_string, video_link_string)
{
    const radius = 0.25;
    const radius_factor_for_text = 1.2;
    var canvas;
    var illustration;

    canvas = document.getElementById("simple_rotate_mapping_eigen");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -2.5, -2.5, +2.5, +2.5, true, -2.0, -2.0, 2.0, 2.0, 1.0);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.5;
    illustration.mGridSize = 1.0;
    illustration.mSquareSize = 0.5;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var theta = illustration.fAdd1DPoint(0, false);
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[0] = theta;

    var costheta = illustration.fAddFunctionOfTwo1DPoints(theta, theta, SAM_FUNC_COSINE, false);
    var sintheta = illustration.fAddFunctionOfTwo1DPoints(theta, theta, SAM_FUNC_SINE, false);

    var p2_idx = illustration.fAdd2DPoint(costheta, sintheta);

    var p1_idx = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
//    var p2_idx = illustration.fLazyAdd2DPoint(0.3, 0.1, true); // U
//    var p3_idx = illustration.fLazyAdd2DPoint(1.0, 0.0, false); // V
//    var p4_idx = illustration.fLazyAdd2DPoint(0.8, 0.2, false); // W
//    var outside_left = illustration.fLazyAdd2DPoint(-2.0, 0.0, false);
//    var outside_right = illustration.fLazyAdd2DPoint(2.0, 0.0, false);

    var e1_coord = illustration.fLazyAdd2DPoint(1.05, -0.05, false);
    var e2_coord = illustration.fLazyAdd2DPoint(-0.05, 1.05, false);


    var a00 = illustration.fAdd1DPoint(      78.0/100.0, false);
    var a01 = illustration.fAdd1DPoint(      124.0/100.0, false);
    var a10 = illustration.fAdd1DPoint(      96.0/100.0, false);
    var a11 = illustration.fAdd1DPoint(     -132.0/100.0, false);

    var A_2x2 = { m00: a00, m01: a01, 
                  m10: a10, m11: a11};

    var p4_idx = illustration.fMultiplyMatrixByVector2D(A_2x2, p2_idx);


    // the following two points are used to position "[u,v]": the points are located a little further out than the arc end points
    //var p5_idx =   // not used
    illustration.fCreate2DPointFromLineSegment(p1_idx, p2_idx, radius*radius_factor_for_text);
    //var p6_idx = // not used
    // illustration.fCreate2DPointFromLineSegment(p1_idx, p3_idx, radius*radius_factor_for_text);


    illustration.fAdd2DLine(p1_idx, p2_idx, RED_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p1_idx, p4_idx, HIGHLIGHT_VECTOR_COLOR, 4, true, false, 1.0, 0.0);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(0, p1_idx, p2_idx, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, p1_idx, p4_idx, 1.0);

    illustration.fAddPixelEquation(e1_coord, e1_coord, zero_offset, 2, "right", "top");
    illustration.fAddPixelEquation(e2_coord, e2_coord, zero_offset, 3, "right", "top");

    // Create ellipse outlining the envelope of the resulting vector

    var phi1;
    var first_point, second_point;
    var first_multiplied, second_multiplied;
    var my_line_segment;

    for(var phi0 = 0; phi0 < 2*3.1416; phi0+=3*3.1416/180)
//    var phi0 = 0;
    { 
	phi1 = phi0+3*3.1416/180;
        first_point = illustration.fLazyAdd2DPoint(Math.cos(phi0),Math.sin(phi0),false);
        second_point = illustration.fLazyAdd2DPoint(Math.cos(phi1),Math.sin(phi1),false);

        first_multiplied = illustration.fMultiplyMatrixByVector2D(A_2x2, first_point);
        second_multiplied = illustration.fMultiplyMatrixByVector2D(A_2x2, second_point);
        my_line_segment = illustration.fAdd2DLine(first_multiplied, second_multiplied, BLUE_COLOR, 2, false, false, 1.0, 0.0);
        illustration.fSetVisibilityBooleans(my_line_segment, [false, true]);
    }
}


function fCH10_InitCovarianceEigenCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;

    canvas = document.getElementById("covariance_eigenvectors_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.35, -1.35, +1.35, +1.35, true, -1.2, -1.2, 1.2, 1.2, 1.0);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.5;
    illustration.mSquareSize = 0.25;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    const numPoints = 25;

    var pointsMatrix = new Array(2);
    pointsMatrix[0] = new Array(numPoints);
    pointsMatrix[1] = new Array(numPoints);

    for(var q=0; q < numPoints; q++)
    {
        const factor = 0.7;
        var y = (Math.random() - 0.5)*factor;
        var x = (Math.random() - 0.5)*0.5*factor + 0.5*y;
        var x_idx = illustration.fAdd1DPoint(x, true);
        var y_idx = illustration.fAdd1DPoint(y, true);
        var P = illustration.fAdd2DPoint(x_idx, y_idx);

        illustration.fAdd2DCirclePixelRadius(P, 4, 0.0, BLACK_COLOR, BLUE_COLOR, true);

        pointsMatrix[0][q] = x_idx;
        pointsMatrix[1][q] = y_idx;
    }

    // compute average vector of each column vectors in pointsMatrix
    var averageVector = illustration.fComputeAverageVectorFromMatrix(pointsMatrix);
    console.log("avg vec [" + averageVector.length + "]: " + illustration.fGet1DPointValue(averageVector[0]) + " " + illustration.fGet1DPointValue(averageVector[1]));

    var averageVectorPoint = illustration.fAdd2DPoint(averageVector[0], averageVector[1]);

    // subtract averageVector from all columns in the pointsMatrix
    var matrix = illustration.fMatrixSubVector(pointsMatrix, averageVector);
    var covMatrix = illustration.fMultiplyMatrixByItsTranspose(matrix);
    var lambdas = illustration.fFindEigenValues2x2Matrix(covMatrix);
    var ev = illustration.fFindEigenVectors2x2Matrix(covMatrix, lambdas);

    var EV0 = illustration.fAdd2DPoint(ev.eigenvec0x, ev.eigenvec0y);
    var EV1 = illustration.fAdd2DPoint(ev.eigenvec1x, ev.eigenvec1y);

    var ev0  = illustration.fCreateNormalized2DVector(EV0);
    var ev1  = illustration.fCreateNormalized2DVector(EV1);

    var sqrtLambda0 = illustration.fAddFunctionOfTwo1DPoints(lambdas.lambda0, 0, SAM_FUNC_SQRT, false);
    var sqrtLambda1 = illustration.fAddFunctionOfTwo1DPoints(lambdas.lambda1, 0, SAM_FUNC_SQRT, false);

    var scaleFactor = illustration.fAdd1DPoint(0.2041, false);
    var sqrtLambda0_scaled = illustration.fAddFunctionOfTwo1DPoints(sqrtLambda0, scaleFactor, SAM_FUNC_MUL, false);
    var sqrtLambda1_scaled = illustration.fAddFunctionOfTwo1DPoints(sqrtLambda1, scaleFactor, SAM_FUNC_MUL, false);


    // what we're visualizing right now are normalized eigenvectors times eigenvalues. Correct?
    //var ev0p = illustration.fScalarMult2DVector(lambdas.lambda0, ev0, false);
    //var ev1p = illustration.fScalarMult2DVector(lambdas.lambda1, ev1, false);

    // this is sqrt(eigvalue) * non_normalized_eigen_vector
    var ev0p = illustration.fScalarMult2DVector(sqrtLambda0_scaled, ev0, false);
    var ev1p = illustration.fScalarMult2DVector(sqrtLambda1_scaled, ev1, false);

    var ev0q = illustration.fAdd2DVectors(ev0p, averageVectorPoint, false);
    var ev1q = illustration.fAdd2DVectors(ev1p, averageVectorPoint, false);


    var ev_line0 = illustration.fAdd2DLine(averageVectorPoint, ev0q, GREEN_COLOR, 2, true, false, 0.0, 0.0);
    var ev_line1 = illustration.fAdd2DLine(averageVectorPoint, ev1q, GREEN_COLOR, 2, true, false, 0.0, 0.0);
    illustration.fSetVisibilityBooleans(ev_line0, [false, true]);
    illustration.fSetVisibilityBooleans(ev_line1, [false, true]);
    illustration.fAdd2DCirclePixelRadius(averageVectorPoint, 6, 0.0, BLACK_COLOR, RED_COLOR, true);

}

//==============================================================================
// A guitar string
//================================================================================
function fCH10_InitGuitarCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("guitar_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
//    illustration = new SamIllustration3DObj(canvas, -0.2, -0.2, +1.5, +0.9, false, -1.75, -1.5, 1.75, 1.5, 1.0);   // coord space etc.
    illustration = new SamIllustration3DObj(canvas, -0.85, -0.2, +0.85, +1.2, false, -1.75, -1.5, 1.75, 1.5, 1.0);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var tension = illustration.fAdd1DPoint(4, false);
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[0] = tension;

    //var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var O  = illustration.fLazyAdd2DPoint(0,0,false);
    var endpoint = illustration.fLazyAdd2DPoint(0.0,1.0,false);
    var fourK = illustration.fAdd1DPoint(4000.0, false);
    var amplitude = illustration.fAdd1DPoint(0.3, true);
    var halfwayUp = illustration.fAdd1DPoint(0.5, false);
    var tensePosition = illustration.fAdd2DPoint(amplitude, halfwayUp);

    var frequency = illustration.fAdd1DPoint(2*Math.PI, false);
    var phase = illustration.fAdd1DPoint(3*Math.PI/2, false);

    var rootTension = illustration.fAddFunctionOfTwo1DPoints(tension, tension, SAM_FUNC_SQRT, false);
    var periodTinMilliSec = illustration.fAddFunctionOfTwo1DPoints(fourK, rootTension, SAM_FUNC_DIV, false);

//    var periodTinMilliSec = illustration.fAdd1DPoint(200, false);

    var controlLineStart = illustration.fAdd2DPoint(amplitude, frequency);
    var controlLineStop = illustration.fAdd2DPoint(phase, periodTinMilliSec);

    // Then draw the two tense lines that disappear.

    var stippledLine = illustration.fAdd2DLine(O, endpoint, BLACK_COLOR, 1, false, true, 3, 6);
    illustration.fSetVisibilityBooleans(stippledLine, [true, true]);

    var tenseLine1 = illustration.fAdd2DLine(O, tensePosition, BLUE_COLOR, 3, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(tenseLine1, [true, false]);
    tenseLine1 = illustration.fAdd2DLine(tensePosition, endpoint, BLUE_COLOR, 3, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(tenseLine1, [true, false]);


    var showAngle = illustration.fAddArc(O, tensePosition, endpoint, 0.125, ANGLE_COLOR, 1, false);
    illustration.fSetVisibilityBooleans(showAngle, [true, false]);

    var theAlpha = illustration.fAdd2DEquationNoPopRadius(1, O, tensePosition, endpoint, 0.125, 1.5);
    illustration.fSetVisibilityBooleans(theAlpha, [true, false]);

    // The first line controls where the string starts and stops. 
    var UVline = illustration.fAdd2DLine(O, endpoint, BLUE_COLOR, 3, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(UVline, [false, false]);

    // The second line contains the control variables (amplitude etc).
    var controlLine = illustration.fAdd2DLine(controlLineStart, controlLineStop, BLUE_COLOR, 3, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(controlLine, [false, false]);

    // animated lines
    var anim_line1 = illustration.fAddAnimatedSinus(UVline, controlLine, 2000, -1, SAM_INTERPOLATION_LINEAR, false);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line1, [false, true]);

    // red circle that represents the mass
    var redCircle = illustration.fAdd2DCirclePixelRadius(tensePosition, 10, 1, RED_COLOR, RED_COLOR, true);
    illustration.fSetVisibilityBooleans(redCircle, [true, false]);

    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(0,-0.1,false));

    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 0, tension, 2);

}

//==============================================================================
// Three weights
//================================================================================
function fCH10_InitThreeWeightsCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("three_weights_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -2.65, -2.2, +2.65, +2.2, false, -1.75, -1.5, 1.75, 1.5, 1.0);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

//    var tension = illustration.fAdd1DPoint(4, false);
//    canvas.mSamObj.mSliderConnectedTo1DPointIdx[0] = tension;

    //var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var O  = illustration.fLazyAdd2DPoint(0,0,false);

    // BEGIN variables
    var topAnchor = illustration.fLazyAdd2DPoint(0.0,2.0,false);
    var bottomAnchor = illustration.fLazyAdd2DPoint(0.0,-2.0,false);
    var topWeightY = illustration.fAdd1DPoint(1.0, false);
    var midWeightY = illustration.fAdd1DPoint(0.0, false);
    var botWeightY = illustration.fAdd1DPoint(-1.0, false);
    
    // initial conditions -- position
    var x1_at_0 = illustration.fAdd1DPoint(-0.3, true);
    var x2_at_0 = illustration.fAdd1DPoint(-0.4, true);
    var x3_at_0 = illustration.fAdd1DPoint(-0.5, true);

    // initial condintions -- velocity
    var x1_dot_at_0 = illustration.fAdd1DPoint(0.25, true);
    var x2_dot_at_0 = illustration.fAdd1DPoint(0.5, true);
    var x3_dot_at_0 = illustration.fAdd1DPoint(-1.0, true);

    var topWeightPos = illustration.fAdd2DPoint(x1_at_0, topWeightY);
    var midWeightPos = illustration.fAdd2DPoint(x2_at_0, midWeightY);
    var botWeightPos = illustration.fAdd2DPoint(x3_at_0, botWeightY);

    // end positions for velocity arrows
    var zero = illustration.fAdd1DPoint(0.0, false);
    // We add zero to this and put the movability to false. 
    // This way when we move the top of the arrow, the framework knows that
    // we should move the yellow arrow and not the position of the weight.
    var x1_at_0_plus_zero = illustration.fAddFunctionOfTwo1DPoints(x1_at_0, zero, SAM_FUNC_ADD, false);
    var topWeightPlusVelocityX = illustration.fAddFunctionOfTwo1DPoints(x1_at_0_plus_zero, x1_dot_at_0, SAM_FUNC_ADD, true);
    var topWeightPlusVelocity = illustration.fAdd2DPoint(topWeightPlusVelocityX, topWeightY, true);
    var x2_at_0_plus_zero = illustration.fAddFunctionOfTwo1DPoints(x2_at_0, zero, SAM_FUNC_ADD, false);
    var midWeightPlusVelocityX = illustration.fAddFunctionOfTwo1DPoints(x2_at_0_plus_zero, x2_dot_at_0, SAM_FUNC_ADD, true);
    var midWeightPlusVelocity = illustration.fAdd2DPoint(midWeightPlusVelocityX, midWeightY, true);
    var x3_at_0_plus_zero = illustration.fAddFunctionOfTwo1DPoints(x3_at_0, zero, SAM_FUNC_ADD, false);
    var botWeightPlusVelocityX = illustration.fAddFunctionOfTwo1DPoints(x3_at_0_plus_zero, x3_dot_at_0, SAM_FUNC_ADD, true);
    var botWeightPlusVelocity = illustration.fAdd2DPoint(botWeightPlusVelocityX, botWeightY, true);

    // Now calculate the initial conditions in the diagonoalized domain. 
    // x = R*z and hence z = R' * x, (R'*R = I since R is a rotation matrix).
    var x_at_0 = illustration.fAdd3DPoint(x1_at_0, x2_at_0, x3_at_0);

    var r00 = illustration.fAdd1DPoint(     0.49999999999999994000, false);
    var r01 = illustration.fAdd1DPoint(    -0.70710678118654735000, false);
    var r02 = illustration.fAdd1DPoint(    -0.50000000000000000000, false);
    var r10 = illustration.fAdd1DPoint(    -0.70710678118654724000, false);
    var r11 = illustration.fAdd1DPoint(     0.00000000000000002082, false);
    var r12 = illustration.fAdd1DPoint(    -0.70710678118654724000, false);
    var r20 = illustration.fAdd1DPoint(     0.49999999999999972000, false);
    var r21 = illustration.fAdd1DPoint(     0.70710678118654713000, false);
    var r22 = illustration.fAdd1DPoint(    -0.50000000000000011000, false);

    // define matrix
    var R_3x3 = { m00: r00, m01: r01, m02: r02, 
                  m10: r10, m11: r11, m12: r12,
                  m20: r20, m21: r21, m22: r22};

    // Here we want the transpose, R_t:
    var R_t_3x3 = { m00: r00, m01: r10, m02: r20, 
                    m10: r01, m11: r11, m12: r21,
                    m20: r02, m21: r12, m22: r22};

    var z_at_0 = illustration.fMultiplyMatrixByVector3D(R_t_3x3, x_at_0);

    // Similarly, for z_dot_at_0:
    var x_dot_at_0 = illustration.fAdd3DPoint(x1_dot_at_0, x2_dot_at_0, x3_dot_at_0);
    var z_dot_at_0 = illustration.fMultiplyMatrixByVector3D(R_t_3x3, x_dot_at_0);

    // Now calculate the phase angles phi1, phi2, phi3:
    // The three eigenvalues are 
    // lambda1 = -3.41421356237309490000
    // lambda2 = -2.00000000000000000000
    // lambda3 = -0.58578643762690530000 

    // But we will only use the square root of the negative of these values, so we hardcode these:
    var sl1 = illustration.fAdd1DPoint(1.8477590650225735, false); // sqrt(-(-3.41421356237309490000))
    var sl2 = illustration.fAdd1DPoint(1.4142135623730951, false); // sqrt(-(-2.00000000000000000000))
    var sl3 = illustration.fAdd1DPoint(0.76536686473017979, false); // sqrt(-(-0.58578643762690530000))

    var z_at_0_coords = illustration.fGet1DIndicesFrom3DPoint(z_at_0);
    var z_dot_at_0_coords = illustration.fGet1DIndicesFrom3DPoint(z_dot_at_0);

    var phi1_arctan_numerator = illustration.fAddFunctionOfTwo1DPoints(sl1, z_at_0_coords.x, SAM_FUNC_MUL, false);
    var phi1 = illustration.fAddFunctionOfTwo1DPoints(phi1_arctan_numerator, z_dot_at_0_coords.x, SAM_FUNC_ATAN2, false);
    var phi2_arctan_numerator = illustration.fAddFunctionOfTwo1DPoints(sl2, z_at_0_coords.y, SAM_FUNC_MUL, false);
    var phi2 = illustration.fAddFunctionOfTwo1DPoints(phi2_arctan_numerator, z_dot_at_0_coords.y, SAM_FUNC_ATAN2, false);
    var phi3_arctan_numerator = illustration.fAddFunctionOfTwo1DPoints(sl3, z_at_0_coords.z, SAM_FUNC_MUL, false);
    var phi3 = illustration.fAddFunctionOfTwo1DPoints(phi3_arctan_numerator, z_dot_at_0_coords.z, SAM_FUNC_ATAN2, false);

    var zero_point_one = illustration.fAdd1DPoint(0.1, false); 
    var one = illustration.fAdd1DPoint(1.0, false); 

    // We can calculate a1 either as z1(0)/sin(phi1) or as zdot1(0)/(sl1*cos(phi1)).
    // If sin(phi1) < 0.1 the first way starts becoming unstable and we shift to 
    // calculating it the other way. 

    var sin_phi1 = illustration.fAddFunctionOfTwo1DPoints(phi1, phi1, SAM_FUNC_SINE, false);
    var a1_according_to_sin = illustration.fAddFunctionOfTwo1DPoints(z_at_0_coords.x, sin_phi1, SAM_FUNC_DIV, false);

    var cos_phi1 = illustration.fAddFunctionOfTwo1DPoints(phi1, phi1, SAM_FUNC_COSINE, false);
    var denominator_phi1 = illustration.fAddFunctionOfTwo1DPoints(sl1, cos_phi1, SAM_FUNC_MUL, false);
    var a1_according_to_cos = illustration.fAddFunctionOfTwo1DPoints(z_dot_at_0_coords.x, denominator_phi1, SAM_FUNC_DIV, false);

    var abs_sin_phi1 = illustration.fAddFunctionOfTwo1DPoints(sin_phi1, sin_phi1, SAM_FUNC_ABS, false);
    var abs_sin_phi1_minus_0p1 = illustration.fAddFunctionOfTwo1DPoints(abs_sin_phi1, zero_point_one, SAM_FUNC_SUB, false);
    var weight_sin_phi1 = illustration.fAddFunctionOfTwo1DPoints(abs_sin_phi1_minus_0p1, abs_sin_phi1_minus_0p1, SAM_FUNC_BOOLEAN_IS_POSITIVE, false);
    var weight_cos_phi1 = illustration.fAddFunctionOfTwo1DPoints(one, weight_sin_phi1, SAM_FUNC_SUB, false);
    var a1_first_term = illustration.fAddFunctionOfTwo1DPoints(weight_sin_phi1, a1_according_to_sin, SAM_FUNC_MUL, false);
    var a1_second_term = illustration.fAddFunctionOfTwo1DPoints(weight_cos_phi1, a1_according_to_cos, SAM_FUNC_MUL, false);
    var a1_final = illustration.fAddFunctionOfTwo1DPoints(a1_first_term, a1_second_term, SAM_FUNC_ADD, false);

    // now a2

    var sin_phi2 = illustration.fAddFunctionOfTwo1DPoints(phi2, phi2, SAM_FUNC_SINE, false);
    var a2_according_to_sin = illustration.fAddFunctionOfTwo1DPoints(z_at_0_coords.y, sin_phi2, SAM_FUNC_DIV, false);

    var cos_phi2 = illustration.fAddFunctionOfTwo1DPoints(phi2, phi2, SAM_FUNC_COSINE, false);
    var denominator_phi2 = illustration.fAddFunctionOfTwo1DPoints(sl2, cos_phi2, SAM_FUNC_MUL, false);
    var a2_according_to_cos = illustration.fAddFunctionOfTwo1DPoints(z_dot_at_0_coords.y, denominator_phi2, SAM_FUNC_DIV, false);

    var abs_sin_phi2 = illustration.fAddFunctionOfTwo1DPoints(sin_phi2, sin_phi2, SAM_FUNC_ABS, false);
    var abs_sin_phi2_minus_0p1 = illustration.fAddFunctionOfTwo1DPoints(abs_sin_phi2, zero_point_one, SAM_FUNC_SUB, false);
    var weight_sin_phi2 = illustration.fAddFunctionOfTwo1DPoints(abs_sin_phi2_minus_0p1, abs_sin_phi2_minus_0p1, SAM_FUNC_BOOLEAN_IS_POSITIVE, false);
    var weight_cos_phi2 = illustration.fAddFunctionOfTwo1DPoints(one, weight_sin_phi2, SAM_FUNC_SUB, false);
    var a2_first_term = illustration.fAddFunctionOfTwo1DPoints(weight_sin_phi2, a2_according_to_sin, SAM_FUNC_MUL, false);
    var a2_second_term = illustration.fAddFunctionOfTwo1DPoints(weight_cos_phi2, a2_according_to_cos, SAM_FUNC_MUL, false);
    var a2_final = illustration.fAddFunctionOfTwo1DPoints(a2_first_term, a2_second_term, SAM_FUNC_ADD, false);

    // finally a3

    var sin_phi3 = illustration.fAddFunctionOfTwo1DPoints(phi3, phi3, SAM_FUNC_SINE, false);
    var a3_according_to_sin = illustration.fAddFunctionOfTwo1DPoints(z_at_0_coords.z, sin_phi3, SAM_FUNC_DIV, false);

    var cos_phi3 = illustration.fAddFunctionOfTwo1DPoints(phi3, phi3, SAM_FUNC_COSINE, false);
    var denominator_phi3 = illustration.fAddFunctionOfTwo1DPoints(sl3, cos_phi3, SAM_FUNC_MUL, false);
    var a3_according_to_cos = illustration.fAddFunctionOfTwo1DPoints(z_dot_at_0_coords.z, denominator_phi3, SAM_FUNC_DIV, false);

    var abs_sin_phi3 = illustration.fAddFunctionOfTwo1DPoints(sin_phi3, sin_phi3, SAM_FUNC_ABS, false);
    var abs_sin_phi3_minus_0p1 = illustration.fAddFunctionOfTwo1DPoints(abs_sin_phi3, zero_point_one, SAM_FUNC_SUB, false);
    var weight_sin_phi3 = illustration.fAddFunctionOfTwo1DPoints(abs_sin_phi3_minus_0p1, abs_sin_phi3_minus_0p1, SAM_FUNC_BOOLEAN_IS_POSITIVE, false);
    var weight_cos_phi3 = illustration.fAddFunctionOfTwo1DPoints(one, weight_sin_phi3, SAM_FUNC_SUB, false);
    var a3_first_term = illustration.fAddFunctionOfTwo1DPoints(weight_sin_phi3, a3_according_to_sin, SAM_FUNC_MUL, false);
    var a3_second_term = illustration.fAddFunctionOfTwo1DPoints(weight_cos_phi3, a3_according_to_cos, SAM_FUNC_MUL, false);
    var a3_final = illustration.fAddFunctionOfTwo1DPoints(a3_first_term, a3_second_term, SAM_FUNC_ADD, false);

    // now make vectors
    var amplitudes = illustration.fAdd3DPoint(a1_final, a2_final, a3_final);
    var phases = illustration.fAdd3DPoint(phi1, phi2, phi3);
    var eigenvalues = illustration.fAdd3DPoint(sl1, sl2, sl3);

    // END new variables


    // BEGIN new lines
    var stippledLine = illustration.fAdd2DLine(topAnchor, bottomAnchor, BLACK_COLOR, 1, false, true, 3, 6);
    illustration.fSetVisibilityBooleans(stippledLine, [true, true]);

    var fromTopLine = illustration.fAdd2DLine(topAnchor, topWeightPos, BLUE_COLOR, 3, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(fromTopLine, [true, false]);
    var fromTopWeight = illustration.fAdd2DLine(topWeightPos, midWeightPos, BLUE_COLOR, 3, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(fromTopWeight, [true, false]);
    var fromMidWeight = illustration.fAdd2DLine(midWeightPos, botWeightPos, BLUE_COLOR, 3, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(fromMidWeight, [true, false]);
    var fromBotWeight = illustration.fAdd2DLine(botWeightPos, bottomAnchor, BLUE_COLOR, 3, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(fromBotWeight, [true, false]);

    // yellow arrows that represents the inital velocities
    var topVelocityArrow = illustration.fAdd2DLine(topWeightPos, topWeightPlusVelocity, YELLOW_COLOR, 3, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(topVelocityArrow, [true, false]);
    // yellow arrows that represents the inital velocities
    var midVelocityArrow = illustration.fAdd2DLine(midWeightPos, midWeightPlusVelocity, YELLOW_COLOR, 3, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(midVelocityArrow, [true, false]);
    // yellow arrows that represents the inital velocities
    var botVelocityArrow = illustration.fAdd2DLine(botWeightPos, botWeightPlusVelocity, YELLOW_COLOR, 3, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(botVelocityArrow, [true, false]);

    // red circles that represents the mass
    var topRedCircle = illustration.fAdd2DCirclePixelRadius(topWeightPos, 10, 1, RED_COLOR, RED_COLOR, true);
    illustration.fSetVisibilityBooleans(topRedCircle, [true, false]);
    var midRedCircle = illustration.fAdd2DCirclePixelRadius(midWeightPos, 10, 1, RED_COLOR, RED_COLOR, true);
    illustration.fSetVisibilityBooleans(midRedCircle, [true, false]);
    var botRedCircle = illustration.fAdd2DCirclePixelRadius(botWeightPos, 10, 1, RED_COLOR, RED_COLOR, true);
    illustration.fSetVisibilityBooleans(botRedCircle, [true, false]);


    // END new lines


    // BEGIN new animation lines

    // What we need to animate is the following:
    //    the y-coordinates for the animated line segments
    //    the phases (phi1, phi2, phi3) and the amplitudes (a1, a2, a3)
    //    the eigenvalues (sl1, sl2, sl3) (really the sqrt of the negatives of the eigenvalues)
    //    the rotation matrix R
 
    // First:
    //    the y-coordinates for the animated line segments
    // we do that by sending in all the line semgents (only the y-coordinates of these will be used)
    var animFromTopLine = illustration.fAdd2DLine(topAnchor, topWeightPos, BLUE_COLOR, 3, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(animFromTopLine, [false, false]);
    var animFromTopWeight = illustration.fAdd2DLine(topWeightPos, midWeightPos, BLUE_COLOR, 3, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(animFromTopWeight, [false, false]);
    var animFromMidWeight = illustration.fAdd2DLine(midWeightPos, botWeightPos, BLUE_COLOR, 3, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(animFromMidWeight, [false, false]);
    var animFromBotWeight = illustration.fAdd2DLine(botWeightPos, bottomAnchor, BLUE_COLOR, 3, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(animFromBotWeight, [false, false]);

    // The rest of the variables needed to animate we just forward:
    // animated lines
    var anim_three_weights = illustration.fAddAnimatedThreeWeights(animFromTopLine, animFromTopWeight, animFromMidWeight, animFromBotWeight, phases, amplitudes, eigenvalues, R_3x3, 20000, -1, SAM_INTERPOLATION_LINEAR, false);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_three_weights, [false, true]);

    // END new animation lines

//    var x_at_0_coords = illustration.fGet1DIndicesFrom3DPoint(z_at_0);
//    var x_dot_at_0_coords = illustration.fGet1DIndicesFrom3DPoint(z_dot_at_0);
    var x_at_0_coords = illustration.fGet1DIndicesFrom3DPoint(x_at_0);
    var x_dot_at_0_coords = illustration.fGet1DIndicesFrom3DPoint(x_dot_at_0);


    // print initial conditions for x (position) to the left
//    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(-1.75,-1.5,false));
//    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 0, a3_according_to_cos, 20);

    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(-1.75,-1.5,false));
    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 0, x_at_0_coords.x, 2);
    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(-1.75,-1.75,false));
    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 1, x_at_0_coords.y, 2);
    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(-1.75,-2.0,false));
    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 2, x_at_0_coords.z, 2);

    // print initial conditions for x_dot (velocity) to the right

    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(2,-1.5,false));
    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 3, x_dot_at_0_coords.x, 2);
    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(2,-1.75,false));
    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 4, x_dot_at_0_coords.y, 2);
    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(2,-2.0,false));
    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 5, x_dot_at_0_coords.z, 2);

    // print amplitudes to the right

    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(2, 1.80,false));
    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 6, a1_final, 2);
    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(2, 1.55,false));
    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 7, a2_final, 2);
    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(2, 1.30,false));
    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 8, a3_final, 2);

    // printe phases to the left

    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(-2, 1.80,false));
    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 9, phi1, 2);
    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(-2, 1.55,false));
    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 10, phi2, 2);
    var placement_offset_coords = illustration.fGet1DIndicesFrom2DPoint(illustration.fLazyAdd2DPoint(-2, 1.30,false));
    illustration.fAdd2DEquationPlusUpdatable(placement_offset_coords.x, placement_offset_coords.y, 0.0, 11, phi3, 2);
}

//==============================================================================
// Three weights
//================================================================================
function fCH10_InitThreeWeightsTestCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("three_weights_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -2.65, -2.2, +2.65, +2.2, false, -1.75, -1.5, 1.75, 1.5, 1.0);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var tension = illustration.fAdd1DPoint(4, false);
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[0] = tension;

    //var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var O = illustration.fLazyAdd2DPoint(0,0,false);

    var zero = illustration.fAdd1DPoint(0.0, false);

    var Ax = illustration.fAdd1DPoint(0.3, true);
    var Ay = illustration.fAdd1DPoint(0.0, false);
    var A =  illustration.fAdd2DPoint(Ax, Ay);

    var dx = illustration.fAdd1DPoint(0.3, true);
    var By = illustration.fAdd1DPoint(0.0, false);


    var Ax_dummy = illustration.fAddFunctionOfTwo1DPoints(Ax, zero, SAM_FUNC_ADD, false);


    var Bx = illustration.fAddFunctionOfTwo1DPoints(Ax_dummy, dx, SAM_FUNC_ADD, true);

    var B =  illustration.fAdd2DPoint(Bx, By, true);


    var lineOA = illustration.fAdd2DLine(O, A, BLUE_COLOR, 3, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(lineOA, [true, false]);
    var lineAB = illustration.fAdd2DLine(A, B, GREEN_COLOR, 3, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(lineAB, [true, false]);
}


// to debug with local files, open Chrome like this on macOS:
// open /Applications/Google\ Chrome.app --args --allow-file-access-from-files
function fCH10_InitLinearCombinationOfImages(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("eigen_linear_combination_of_images");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.5, -1.1, +3.5, +1.2, true, -1.0, -1.0, 1.1, 1.1, 0.75);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);


    var P00 =  illustration.fLazyAdd2DPoint(-1.0, -1.0, false);
    var P01 =  illustration.fLazyAdd2DPoint(-1.0, 1.0, false);
    var P10 =  illustration.fLazyAdd2DPoint(1.0, -1.0, false);
    var P11 =  illustration.fLazyAdd2DPoint(1.0, 1.0, false);
//    illustration.fAdd2DLine(P00, P01, RED_COLOR, 3, false, false, 1.0, 0.0);
//    illustration.fAdd2DLine(P01, P11, RED_COLOR, 3, false, false, 1.0, 0.0);
//    illustration.fAdd2DLine(P11, P10, RED_COLOR, 3, false, false, 1.0, 0.0);
//    illustration.fAdd2DLine(P10, P00, RED_COLOR, 3, false, false, 1.0, 0.0);
    illustration.fAdd2DPolygon([P00,P01,P11,P10], 0.0, BLACK_COLOR, PLANE_COLOR_ALPHA, true);


    var zero = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var img1 = illustration.fAddImage("O.png", zero, 1, 1);
    var img2 = illustration.fAddImage("E1.png", zero, 1, 1);
    var img3 = illustration.fAddImage("E2.png", zero, 1, 1);

    illustration.fSetVisibilityBooleans(img1, [false]);
    illustration.fSetVisibilityBooleans(img2, [false]);
    illustration.fSetVisibilityBooleans(img3, [false]);


    var weight1 = illustration.fAdd1DPoint(1.0, false);
    var weight2 = illustration.fAdd1DPoint(0.5, true);
    var weight3 = illustration.fAdd1DPoint(0.5, true);

    var p2d = illustration.fAdd2DPoint(weight2, weight3);
    illustration.fAdd2DCirclePixelRadius(p2d, 10, 0.0, RED_COLOR, BLACK_COLOR, true);

    var img_origin2 = illustration.fLazyAdd2DPoint(2.00, 1.00, false);

    var minmax_img2 = [-0.156742699144272, 0.077213922203727];
    var minmax_img3 = [-0.221154655740796, 0.146746269036483];

     illustration.fAddLinearCombinationOfImages(img1, img2, minmax_img2, img3, minmax_img3, weight1, weight2, weight3, img_origin2, 0.18, 1.0/1.3);
}
//============================================================================
// The CubeShadow 3D canvas
//============================================================================
function fCH10_InitCubeShadow3DCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("cube_shadow_3D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.42, -0.3, +0.42, +0.3, false, -1.75, -1.40, 1.75, 1.5, 0.90);   // coord space etc.
    var camera = new SamCameraObj(canvas,new Vec3(-2.75, 2.0, 4.5), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.75, 0.0), 1.0);
    illustration.fSetupCameras([camera]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);
    illustration.fActivateDepth3DSorting(true);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);

    // create plane points
    var p1_idx = illustration.fLazyAdd3DPoint(-2.0, 0.0, -2.0, false);
    var p2_idx = illustration.fLazyAdd3DPoint(+2.0, 0.0, -2.0, false);
    var p3_idx = illustration.fLazyAdd3DPoint(+2.0, 0.0, +2.0, false);
    var p4_idx = illustration.fLazyAdd3DPoint(-2.0, 0.0, +2.0, false);

    // create eigenvectors
    var eig1 = illustration.fLazyAdd3DPoint(1.0, 0.0, 0.0, false);
    var eig2 = illustration.fLazyAdd3DPoint(0.0, 0.0, 1.0, false);



    // cubesize = cs
    var cbs = 0.5;
    var cube000 = illustration.fLazyAdd3DPoint(0.0, 1.0, 0.0, false);
    var cube001 = illustration.fLazyAdd3DPoint(0.0, 1.0, cbs, false);
    var cube011 = illustration.fLazyAdd3DPoint(0.0, cbs+1.0, cbs, false);
    var cube010 = illustration.fLazyAdd3DPoint(0.0, cbs+1.0, 0.0, false);
    var cube100 = illustration.fLazyAdd3DPoint(cbs, 1.0, 0.0, false);
    var cube110 = illustration.fLazyAdd3DPoint(cbs, cbs+1.0, 0.0, false);
    var cube101 = illustration.fLazyAdd3DPoint(cbs, 1.0, cbs, false);
    var cube111 = illustration.fLazyAdd3DPoint(cbs, cbs+1.0, cbs, false);

    // Calculations to compute the linear mapping Y=AX that 
    // projects a point onto the plane that goes through the origin
    // and has normal (nx, ny, nz) along the vector (rx, ry, rx). 

    var lite_mindre = 1.0;

    var nx = 0.0*lite_mindre;
    var ny = 1.0*lite_mindre;
    var nz = 0.0*lite_mindre;

    var rx = 0.5*lite_mindre;
    var ry = 1.0*lite_mindre;
    var rz = 0.25*lite_mindre;

    // Projection formla for a point p projected onto the plane
    // 
    //              n . p
    // p_hat = p - ------ r  =  p - alpha r
    //              n . r 



    // Create image of first basis vector (1, 0, 0)' -> (a11 a21 a31)
    var alpha = (nx*1 + ny*0 + nz*0)/(nx*rx+ny*ry+nz*rz);
    var a11 = illustration.fAdd1DPoint(1 - alpha*rx, false);
    var a21 = illustration.fAdd1DPoint(0 - alpha*ry, false);
    var a31 = illustration.fAdd1DPoint(0 - alpha*rz, false);

    // Create image of second basis vector (1, 0, 0)' -> (a12 a22 a32)
    alpha = (nx*0 + ny*1 + nz*0)/(nx*rx+ny*ry+nz*rz);
    var a12 = illustration.fAdd1DPoint(0 - alpha*rx, false);
    var a22 = illustration.fAdd1DPoint(1 - alpha*ry, false);
    var a32 = illustration.fAdd1DPoint(0 - alpha*rz, false);

    // Create image of third basis vector (1, 0, 0)' -> (a13 a23 a33)
    alpha = (nx*0 + ny*0 + nz*1)/(nx*rx+ny*ry+nz*rz);
    var a13 = illustration.fAdd1DPoint(0 - alpha*rx, false);
    var a23 = illustration.fAdd1DPoint(0 - alpha*ry, false);
    var a33 = illustration.fAdd1DPoint(1 - alpha*rz, false);

    var A = illustration.fCreate3DMatrix(a11, a12, a13, a21, a22, a23, a31, a32, a33);
    var cube000shade = illustration.fMultiplyMatrixByVector3D(A, cube000);
    var cube001shade = illustration.fMultiplyMatrixByVector3D(A, cube001);
    var cube011shade = illustration.fMultiplyMatrixByVector3D(A, cube011);
    var cube010shade = illustration.fMultiplyMatrixByVector3D(A, cube010);
    var cube100shade = illustration.fMultiplyMatrixByVector3D(A, cube100);
    var cube110shade = illustration.fMultiplyMatrixByVector3D(A, cube110);
    var cube101shade = illustration.fMultiplyMatrixByVector3D(A, cube101);
    var cube111shade = illustration.fMultiplyMatrixByVector3D(A, cube111);

    // plane equation

    var S = illustration.fLazyAdd3DPoint(-1.3, 0.0, -1.0, false);
    var N = illustration.fLazyAdd3DPoint(-1.3, 0.8*lite_mindre, -1.0, false);

    var S_plus_eig1 = illustration.fLazyAdd3DPoint(-0.3, 0.0, -1.0, false);
    var S_plus_eig2 = illustration.fLazyAdd3DPoint(-1.3, 0.0, 0.0, false);


    var SplusR = illustration.fLazyAdd3DPoint(-1.3+0.6983*rx, 0.0+0.6983*ry, -1.0+0.6983*rz, false);

    //================================ DRAW STUFF ==========================

    // draw the plane
    var plane = illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 2.5, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);
    illustration.fSetSortBoolean(plane, false);    

    // draw the normal
    var thecircle = illustration.fAdd3DCirclePixelRadius(S, 4, 0.0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fSetSortBoolean(thecircle, false);    

    var eig1_line = illustration.fAdd3DLine(S, S_plus_eig1, BLACK_COLOR, 3, true, false, 6.0 ,3.0);
    var eig2_line = illustration.fAdd3DLine(S, S_plus_eig2, BLACK_COLOR, 3, true, false, 6.0 ,3.0);

    // draw the cube
    var cube_side0 = illustration.fAdd3DPolygon([cube000,cube001,cube011,cube010], 0.0, BLACK_COLOR, "rgb(255,0,0)", true);
    var cube_side1 = illustration.fAdd3DPolygon([cube010,cube110,cube100,cube000], 0.0, BLACK_COLOR, "rgb(0,255,0)", true);
    var cube_side2 = illustration.fAdd3DPolygon([cube100,cube101,cube001,cube000], 0.0, BLACK_COLOR, "rgb(0,0,255)", true);
    var cube_side3 = illustration.fAdd3DPolygon([cube110,cube111,cube101,cube100], 0.0, BLACK_COLOR, "rgb(0,255,255)", true);
    var cube_side4 = illustration.fAdd3DPolygon([cube001,cube101,cube111,cube011], 0.0, BLACK_COLOR, "rgb(255,0,255)", true);
    var cube_side5 = illustration.fAdd3DPolygon([cube010,cube011,cube111,cube110], 0.0, BLACK_COLOR, "rgb(255,255,0)", true);
    
    illustration.fActivateComputeDiffuseLighting(cube_side0, true);
    illustration.fActivateComputeDiffuseLighting(cube_side1, true);
    illustration.fActivateComputeDiffuseLighting(cube_side2, true);
    illustration.fActivateComputeDiffuseLighting(cube_side3, true);
    illustration.fActivateComputeDiffuseLighting(cube_side4, true);
    illustration.fActivateComputeDiffuseLighting(cube_side5, true);

    illustration.fSetVisibilityBooleans(cube_side0, [true, true, true, true]);
    illustration.fSetVisibilityBooleans(cube_side1, [true, true, true, true]);
    illustration.fSetVisibilityBooleans(cube_side2, [true, true, true, true]);
    illustration.fSetVisibilityBooleans(cube_side3, [true, true, true, true]);
    illustration.fSetVisibilityBooleans(cube_side4, [true, true, true, true]);
    illustration.fSetVisibilityBooleans(cube_side5, [true, true, true, true]);

    var cubeshade_side0 = illustration.fAdd3DPolygon([cube000shade,cube001shade,cube011shade,cube010shade], 0.0, BLACK_COLOR, "rgb(0,0,0)", true);
    var cubeshade_side1 = illustration.fAdd3DPolygon([cube000shade,cube100shade,cube110shade,cube010shade], 0.0, BLACK_COLOR, "rgb(0,0,0)", true);
    var cubeshade_side2 = illustration.fAdd3DPolygon([cube000shade,cube001shade,cube101shade,cube100shade], 0.0, BLACK_COLOR, "rgb(0,0,0)", true);
    var cubeshade_side3 = illustration.fAdd3DPolygon([cube100shade,cube101shade,cube111shade,cube110shade], 0.0, BLACK_COLOR, "rgb(0,0,0)", true);
    var cubeshade_side4 = illustration.fAdd3DPolygon([cube001shade,cube101shade,cube111shade,cube011shade], 0.0, BLACK_COLOR, "rgb(0,0,0)", true);
    var cubeshade_side5 = illustration.fAdd3DPolygon([cube010shade,cube011shade,cube111shade,cube110shade], 0.0, BLACK_COLOR, "rgb(0,0,0)", true);

    illustration.fSetSortBoolean(cubeshade_side0, false);    
    illustration.fSetSortBoolean(cubeshade_side1, false);    
    illustration.fSetSortBoolean(cubeshade_side2, false);    
    illustration.fSetSortBoolean(cubeshade_side3, false);    
    illustration.fSetSortBoolean(cubeshade_side4, false);    
    illustration.fSetSortBoolean(cubeshade_side5, false);    

    illustration.fSetVisibilityBooleans(cubeshade_side0, [true, true, true, true]);
    illustration.fSetVisibilityBooleans(cubeshade_side1, [true, true, true, true]);
    illustration.fSetVisibilityBooleans(cubeshade_side2, [true, true, true, true]);
    illustration.fSetVisibilityBooleans(cubeshade_side3, [true, true, true, true]);
    illustration.fSetVisibilityBooleans(cubeshade_side4, [true, true, true, true]);
    illustration.fSetVisibilityBooleans(cubeshade_side5, [true, true, true, true]);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);


    //var vector_along_which_to_project =
    var eig3_text = illustration.fCreateTextOffsetPoint3D(S, SplusR, 0.80, 1);
    illustration.fAdd3DPixelEquation(eig3_text, S, SplusR, 2, zero_offset, 3, "wrt_to_text_point", "wrt_to_text_point");


    var OPvector = illustration.fAdd3DLine(S, cube010, RED_COLOR, 3, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(OPvector, [false, true, true, true]);
    var OPprimevector = illustration.fAdd3DLine(S, cube010shade, BLUE_COLOR, 3, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(OPprimevector, [false, false, true, true, true]);
    var OPbisvector = illustration.fAdd3DLine(cube010shade, cube010, GREEN_COLOR, 3, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(OPbisvector, [false, false, true, true, true]);


    illustration.fAdd3DLine(S, SplusR, BLACK_COLOR, 3, true, false, 6.0, 3.0);


    // print origin (which is in S)
    illustration.fAdd3DPixelEquationAtVectorEndPoint(0, S_plus_eig1, S, 1.0);

    var normal_text = illustration.fCreateTextOffsetPoint3D(S, S_plus_eig1, 0.80, 1);
    illustration.fAdd3DPixelEquation(normal_text, S, S_plus_eig1, 2, zero_offset, 1, "wrt_to_text_point", "wrt_to_text_point");
    var r_text = illustration.fCreateTextOffsetPoint3D(S, S_plus_eig2, 0.80, 1);
    illustration.fAdd3DPixelEquation(r_text, S, S_plus_eig2, 2, zero_offset, 2, "wrt_to_text_point", "wrt_to_text_point");

}
