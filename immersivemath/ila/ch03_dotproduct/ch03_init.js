///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Str�m and Tomas Akenine-M�ller
///////////////////////////////////////////////////////////////////////////////////////////////
// init functions for this chapter...


//================================================================================
// The ANGLES canvas
//================================================================================
function fCH3_InitAnglesCanvas(figure_number_string, video_link_string)
{
    const radius = 0.15;
    const right_angle_side = 0.1;
    var canvas;
    var illustration;
    canvas = document.getElementById("angles_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.2, -0.2, 1.8, 1.3, false, -0.2, -0.2, 1.8, 1.3, 0.75);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetVideoLink(video_link_string);

    // lower left corner: angle=0
    var p1_idx = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var p2_idx = illustration.fLazyAdd2DPoint(0.15, 0.45, false);
    var p3_idx = illustration.fLazyAdd2DPoint(0.2, 0.6, false);
    illustration.fAdd2DLine(p1_idx, p2_idx, BLACK_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p1_idx, p3_idx, BLACK_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAddArc(p1_idx, p2_idx, p3_idx, radius, ANGLE_COLOR, 1, false);
    illustration.fAdd2DCirclePixelRadius(p1_idx, 2, 0.0, BLACK_COLOR, BLACK_COLOR, true);

    // upper left corner: angle < pi/2
    var p4_idx = illustration.fLazyAdd2DPoint(0.1, 1.0, false);
    var p5_idx = illustration.fLazyAdd2DPoint(0.35, 0.7, false);
    var p6_idx = illustration.fLazyAdd2DPoint(0.7, 1.1, false);
    illustration.fAdd2DLine(p4_idx, p5_idx, BLACK_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p4_idx, p6_idx, BLACK_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAddArc(p4_idx, p5_idx, p6_idx, radius, ANGLE_COLOR, 1, false);
    illustration.fAdd2DCirclePixelRadius(p4_idx, 2, 0.0, BLACK_COLOR, BLACK_COLOR, true);

    // upper right corner: angle > pi/2
    var p7_idx = illustration.fLazyAdd2DPoint(1.0, 1.0, false);
    var p8_idx = illustration.fLazyAdd2DPoint(0.8, 0.6, false);
    var p9_idx = illustration.fLazyAdd2DPoint(1.6, 1.1, false);
    illustration.fAdd2DLine(p7_idx, p8_idx, BLACK_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p7_idx, p9_idx, BLACK_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAddArc(p7_idx, p8_idx, p9_idx, radius, ANGLE_COLOR, 1, false);
    illustration.fAdd2DCirclePixelRadius(p7_idx, 2, 0.0, BLACK_COLOR, BLACK_COLOR, true);

    // lower right corner: angle = pi/2
    var p10_idx = illustration.fLazyAdd2DPoint(1.2, 0.0, false);
    var p11_idx = illustration.fLazyAdd2DPoint(0.9, 0.3, false);
    var p12_idx = illustration.fLazyAdd2DPoint(1.7, 0.5, false);
    illustration.fAdd2DLine(p10_idx, p11_idx, BLACK_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p10_idx, p12_idx, BLACK_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fCreateRightAngleLines(p10_idx, p11_idx, p12_idx, right_angle_side, ANGLE_COLOR, 1);
    illustration.fAdd2DCirclePixelRadius(p10_idx, 2, 0.0, BLACK_COLOR, BLACK_COLOR, true);

    // middle bottom: angle = pi
    var p13_idx = illustration.fLazyAdd2DPoint(0.5, 0.2, false);
    var p14_idx = illustration.fLazyAdd2DPoint(0.8, 0.35, false);
    var p15_idx = illustration.fLazyAdd2DPoint(0.2, 0.05, false);
    illustration.fAdd2DLine(p13_idx, p14_idx, BLACK_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p13_idx, p15_idx, BLACK_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAddArc(p13_idx, p14_idx, p15_idx, 0.75*radius, ANGLE_COLOR, 1, false);
    illustration.fAdd2DCirclePixelRadius(p13_idx, 2, 0.0, BLACK_COLOR, BLACK_COLOR, true);
}

//================================================================================
// The VECTOR LENGTH 2D canvas
//================================================================================
function fCH3_InitVectorLength2DCanvas(figure_number_string, video_link_string)
{
    const right_angle_side = 0.1;
    var canvas;
    var illustration;
    canvas = document.getElementById("vector_length2D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.3, -0.4, 1.8, 1.8, false, -0.2, -0.2, 1.8, 1.8, 1.2);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    //illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var p1_idx = illustration.fLazyAdd2DPoint(0.0, 1.1-1.3, false);
    var p2_idx = illustration.fLazyAdd2DPoint(1.5, 1.1-1.3, false);
    var p3_idx = illustration.fLazyAdd2DPoint(1.5, 1.7-1.3, false);
    illustration.fAdd2DLine(p1_idx, p2_idx, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(p2_idx, p3_idx, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(p3_idx, p1_idx, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fCreateRightAngleLines(p2_idx, p1_idx, p3_idx, right_angle_side, ANGLE_COLOR, 1);

    illustration.fAdd2DEquationNoPopLine(0, p1_idx, p2_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(1, p2_idx, p3_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(2, p3_idx, p1_idx, 0.5, 1.0);

    var p4_idx = illustration.fLazyAdd2DPoint(-0.1, 0.75, false);
    var p5_idx = illustration.fLazyAdd2DPoint( 1.7, 0.75, false);
    var p6_idx = illustration.fLazyAdd2DPoint(0.0, -0.1+0.75, false);
    var p7_idx = illustration.fLazyAdd2DPoint(0.0, 0.8+0.75, false);
    var p8_idx = illustration.fLazyAdd2DPoint(0.0, 0.75, false);
    var p9_idx = illustration.fLazyAdd2DPoint(1.5, 0.6+0.75, false);
    var p10_idx = illustration.fLazyAdd2DPoint(1.5, 0.75, false);
    var p11_idx = illustration.fLazyAdd2DPoint(0.0, 0.6+0.75, false);

    illustration.fAdd2DLine(p4_idx, p5_idx,  BLACK_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p6_idx, p7_idx,  BLACK_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p8_idx, p9_idx,  BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p9_idx, p10_idx, GRAY_COLOR, 1, false, true, 10, 2.0);
    illustration.fAdd2DLine(p9_idx, p11_idx, GRAY_COLOR, 1, false, true, 10, 2.0);

    illustration.fAdd2DEquationNoPopLine(6, p9_idx, p8_idx, 0.5, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(3, p9_idx, p10_idx, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(4, p9_idx, p11_idx, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(5, p8_idx, p9_idx, 1.0);
}

//================================================================================
// The NO SOLUTIONS PLANE canvas
//================================================================================
function fCH3_InitLengthFormulaExplained(figure_number_string, video_link_string)
{
    const right_angle_size = 0.1;
    var canvas;
    var illustration;
    canvas = document.getElementById("length_formula_explained_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas,  -0.575, -0.325, 0.575, 0.325, false, -0.55, -0.30, +0.55, +0.30, 1.1);   // coord space etc.

    // The following is also used in camera calculations
    var vx_val = 2.0;
    var vy_val = 1.0; 
    var vz_val = 1.25;

    // kryssprodukten som utg�r fr�n r�ta vinkeln i den nya triangeln som bildas
    var sx_val = -vy_val * vz_val;
    var sy_val =  vx_val * vz_val;
    var sz_val = 0;

    // k �r en skalningsvariabel som ber�ttar hur l�ngt bort vi �r ifr�n figuren
    var k = 2.0;
    var skalfaktor = 1.25;
    var titt3x_val = (vx_val + k*sx_val) * skalfaktor;
    var titt3y_val = (vy_val + k*sy_val) * skalfaktor;
    var titt3z_val = (0 + k*sz_val) * skalfaktor;
    
    var camera = new SamCameraObj(canvas,new Vec3(-3.2, 3.0, 6.0), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0);
    var camera2 = new SamCameraObj(canvas,new Vec3(0.0, 0.0, 6.0), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0);
    var camera3 = new SamCameraObj(canvas,new Vec3(titt3x_val, titt3y_val, titt3z_val), new Vec3(0.0, 0.0, -1.0), new Vec3(0.0, 0.0, 0.0), 1.0);
    illustration.fSetupCameras([camera, camera, camera, camera2, camera, camera3]);

    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);
    camera2.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);
    camera3.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);

    var obj;
    var origin = illustration.fLazyAdd3DPoint(0.0, 0.0, 0.0, false);

    var xy_plane_lower_left = illustration.fLazyAdd3DPoint(0.0, 0.0, 0.0, false);
    var xy_plane_upper_left = illustration.fLazyAdd3DPoint(0.0, 1.5,  0.0, false);
    var xy_plane_lower_right = illustration.fLazyAdd3DPoint(2.8, 0.0, 0.0, false);
    var xy_plane_upper_right = illustration.fLazyAdd3DPoint(2.8,  1.5, 0.0, false);
    var firstParallelPlane_obj = illustration.fAdd3DPolygonDepthCueLines([xy_plane_lower_left, xy_plane_upper_left, xy_plane_upper_right, xy_plane_lower_right], 1.0, 3.0, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);
    illustration.fSetVisibilityBooleans(firstParallelPlane_obj,  [false, true, true, true, true, false]);

    var x_axis_point = illustration.fLazyAdd3DPoint(3.0, 0.0, 0.0, false);
    var x_axis_obj = illustration.fAdd3DLine(origin, x_axis_point, BLACK_COLOR, 4, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(x_axis_obj,  [true, true, true, true, true, true]);
    var y_axis_point = illustration.fLazyAdd3DPoint(0.0, 1.75, 0.0, false);
    var y_axis_obj = illustration.fAdd3DLine(origin, y_axis_point, BLACK_COLOR, 4, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(y_axis_obj,  [true, true, true, true, true, true]);
    var z_axis_point = illustration.fLazyAdd3DPoint(0.0, 0.0, 2.0, false);
    var z_axis_obj = illustration.fAdd3DLine(origin, z_axis_point, BLACK_COLOR, 4, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(z_axis_obj,  [true, true, true, true, true, true]);

    var zero = illustration.fAdd1DPoint(0.0,false);
    var vx = illustration.fAdd1DPoint(vx_val,true);
    var vy = illustration.fAdd1DPoint(vy_val,true);
    var vz = illustration.fAdd1DPoint(vz_val,true);
    var v_2D_point  = illustration.fAdd3DPoint(vx, vy, zero);
    var v_2D_vector_obj = illustration.fAdd3DLine(origin, v_2D_point, RED_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(v_2D_vector_obj,  [false, true, true, true, true, true]);
    var dashed_height_start = illustration.fAdd3DPoint(vx, zero, zero);
    var dashed_width_start = illustration.fAdd3DPoint(zero, vy, zero);
    var dashed_height_obj = illustration.fAdd3DLine(dashed_height_start, v_2D_point, BLACK_COLOR, 1, false, true, 5.0, 5.0);
    illustration.fSetVisibilityBooleans(dashed_height_obj,  [false, true, true, true, true, true]);
    var dashed_width_obj = illustration.fAdd3DLine(dashed_width_start, v_2D_point, BLACK_COLOR, 1, false, true, 5.0, 5.0);
    illustration.fSetVisibilityBooleans(dashed_width_obj,  [false, true, true, true, true, true]);

    var v_3D_point = illustration.fAdd3DPoint(vx, vy, vz);
    var v_3D_vector_obj = illustration.fAdd3DLine(origin, v_3D_point, RED_COLOR, 4, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(v_3D_vector_obj,  [true, true, false, false, true, true]);

    var right_angle = illustration.fCreateRightAngle3DLines(dashed_height_start, v_2D_point, origin, right_angle_size, ANGLE_COLOR, 1);
    illustration.fSetVisibilityBooleans(right_angle.line1, [false, false, true, true, false, false]);
    illustration.fSetVisibilityBooleans(right_angle.line2, [false, false, true, true, false, false]);
    illustration.fSetVisibilityBooleans(right_angle.line3, [false, false, true, true, false, false]);
    illustration.fSetVisibilityBooleans(right_angle.line4, [false, false, true, true, false, false]);

    var v_z_part_obj = illustration.fAdd3DLine(v_2D_point, v_3D_point, RED_COLOR, 1, false, true, 5.0, 5.0);
    illustration.fSetVisibilityBooleans(v_z_part_obj,  [false, true, false, false, true, true]);

    right_angle = illustration.fCreateRightAngle3DLines(v_2D_point, origin, v_3D_point, right_angle_size, ANGLE_COLOR, 1);
    illustration.fSetVisibilityBooleans(right_angle.line1, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(right_angle.line2, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(right_angle.line3, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(right_angle.line4, [false, false, false, false, true]);

    obj = illustration.fAdd3DPixelEquationAtVectorEndPoint(0, origin, v_3D_point, 1.0);
    illustration.fSetVisibilityBooleans(obj,  [true, true, false, false, true, false]);
    obj = illustration.fAdd3DPixelEquationAtVectorEndPoint(1, origin, v_2D_point, 1.0);
    illustration.fSetVisibilityBooleans(obj,  [false, true, true, true, true, false]);

    obj = illustration.fAdd3DEquationNoPopLine(2, v_2D_point, origin, 0.55, 0.7);
    illustration.fSetVisibilityBooleans(obj,  [false, false, true, true, true, true]);
    obj = illustration.fAdd3DEquationNoPopLine(3, origin, dashed_height_start, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj,  [false, false, true, true, false, false]);
    obj = illustration.fAdd3DEquationNoPopLine(4, dashed_height_start, v_2D_point, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj,  [false, false, true, true, false, false]);

    obj = illustration.fAdd3DPixelEquationAtVectorEndPoint(5, origin, x_axis_point, 1.0);
    illustration.fSetVisibilityBooleans(obj,  [true, true, true, true, true, true]);
    obj = illustration.fAdd3DPixelEquationAtVectorEndPoint(6, origin, y_axis_point, 1.0);
    illustration.fSetVisibilityBooleans(obj,  [true, true, true, true, true, true]);
    obj = illustration.fAdd3DPixelEquationAtVectorEndPoint(7, origin, z_axis_point, 1.0);
    illustration.fSetVisibilityBooleans(obj,  [true, true, true, true, true, true]);

    obj = illustration.fAdd3DEquationNoPopLine(8, v_3D_point, v_2D_point, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj,  [false, false, false, false, true]);

    obj = illustration.fAdd3DEquationNoPopLine(9, origin, v_3D_point, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj,  [false, false, false, false, true]);
}

//================================================================================
// The RIGHT ANGLE canvas
//================================================================================
function fCH3_InitRightAngleCanvas(figure_number_string, video_link_string)
{
    const radius = 0.25;
    const radius_factor_for_text = 1.5;
    const right_angle_side = 0.1;
    var canvas;
    var illustration;
    canvas = document.getElementById("right_angle_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.2, -0.2, 1.8, 1.3, false, -0.2, -0.2, 1.8, 1.3, 0.75);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);

    var x = 1.6;
    var y = 1.1;
    var X = illustration.fAdd1DPoint(x, true);
    var Y = illustration.fAdd1DPoint(y, false);
    illustration.fAddLimitsTo1DPoint(X, 0.3, 1.7);

    var p1_idx = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var p2_idx = illustration.fAdd2DPoint(X, CONST_ZERO);
    var p3_idx = illustration.fAdd2DPoint(X, Y);

    illustration.fCreateRightAngleLines(p2_idx, p1_idx, p3_idx, right_angle_side, ANGLE_COLOR, 1);

    illustration.fAdd2DLine(p1_idx, p2_idx, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(p2_idx, p3_idx, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(p3_idx, p1_idx, BLACK_COLOR, 2, false, false, 1.0, 0.0);

    illustration.fAddArc(p1_idx, p2_idx, p3_idx, radius, ANGLE_COLOR, 1, false);
    illustration.fAdd2DEquationNoPopRadius(2, p1_idx, p2_idx, p3_idx, radius, radius_factor_for_text);
    illustration.fAdd2DEquationNoPopLine(1, p3_idx, p1_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(0, p1_idx, p2_idx, 0.5, 1.0);
}


//================================================================================
// The PROJECTION FORMULA SIMPLE canvas
//================================================================================
function fCH3_InitProjectionFormulaSimpleCanvas(figure_number_string, video_link_string)
{
    const radius = 0.2;
    const radius_factor_for_text = 1.5;
    const right_angle_side = 0.1;
    var canvas;
    var illustration;
    canvas = document.getElementById("projection_formula_simple_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.4, -0.2, 1.8, 1.3, false, -0.2, -0.2, 1.8, 1.3, 0.85);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var p1_idx = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var p2_idx = illustration.fLazyAdd2DPoint(0.6, 1.0, true); // U
    var p3_idx = illustration.fLazyAdd2DPoint(1.6, 0.4, true); // V
    var p4_idx = illustration.fCreate2DProjection(p2_idx,p3_idx,false);

    illustration.fCreateRightAngleLines(p4_idx, p1_idx, p2_idx, right_angle_side, ANGLE_COLOR, 1);

    illustration.fAdd2DLine(p1_idx, p2_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p1_idx, p3_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p2_idx, p4_idx, BLACK_COLOR, 1, false, true, 9.0, 3);
    illustration.fAdd2DLine(p1_idx, p4_idx, HIGHLIGHT_VECTOR_COLOR, 4, true, false, 1.0, 0.0);

    illustration.fAddArc(p1_idx, p2_idx, p3_idx, radius, ANGLE_COLOR, 1, false);
    illustration.fAdd2DEquationNoPopRadius(3, p1_idx, p2_idx, p3_idx, radius, radius_factor_for_text);
    illustration.fAdd2DEquationNoPopLine(0, p2_idx, p1_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(1, p1_idx, p3_idx, 0.75, 1.0);
    illustration.fAdd2DEquationNoPopLine(2, p1_idx, p4_idx, 0.5, 1.0);
}

//================================================================================
// The DOT PRODUCT DERIVATION canvas
//================================================================================
function fCH3_InitDotProductDerivationCanvas(figure_number_string, video_link_string)
{
    const radius = 0.15;
    const radius_factor_for_text = 1.5;
    var canvas;
    var illustration;
    canvas = document.getElementById("dot_product_derivation_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.2, -0.2, 1.8, 1.8, false, -0.2, -0.2, 1.8, 1.8, 1.1);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    // the top triangle showing the law of cosines
    var p1_idx = illustration.fLazyAdd2DPoint(0.0, 1.3, true);
    var p2_idx = illustration.fLazyAdd2DPoint(1.5, 1.0, true);
    var p3_idx = illustration.fLazyAdd2DPoint(0.8, 1.7, true);
    illustration.fAdd2DLine(p1_idx, p2_idx, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(p2_idx, p3_idx, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(p3_idx, p1_idx, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAddArc(p3_idx, p1_idx, p2_idx, radius, ANGLE_COLOR, 1, false);

    illustration.fAdd2DEquationNoPopLine(0, p3_idx, p1_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(1, p2_idx, p3_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(2, p1_idx, p2_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopRadius(3, p3_idx, p1_idx, p2_idx, radius, radius_factor_for_text);

    // the bottom triangle showing the law of cosines for vectors
    var offset = illustration.fLazyAdd2DPoint(0.0, -1.0, false);
    var p11_idx = illustration.fAdd2DVectors(p1_idx, offset, true);
    var p12_idx = illustration.fAdd2DVectors(p2_idx, offset, true);
    var p13_idx = illustration.fAdd2DVectors(p3_idx, offset, true);
    illustration.fAdd2DLine(p12_idx, p11_idx, BLUE_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p13_idx, p12_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p13_idx, p11_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAddArc(p13_idx, p11_idx, p12_idx, radius, ANGLE_COLOR, 1, false);

    illustration.fAdd2DEquationNoPopLine(4, p13_idx, p11_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(5, p12_idx, p13_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(6, p11_idx, p12_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopRadius(7, p13_idx, p11_idx, p12_idx, radius, 1.0);
}

//================================================================================
// The COSINE THEOREM canvas
//================================================================================
function fCH3_InitCosineTheoremCanvas(figure_number_string, video_link_string)
{
    const radius = 0.15;
    const radius_factor_for_text = 1.6;
    var canvas;
    var illustration;
    canvas = document.getElementById("cosine_theorem_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.2, -0.2, 1.8, 0.8, false, -0.2, -0.2, 1.8, 0.8, 0.37);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    //illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);


    // the bottom triangle showing the law of cosines for vectors

    var p11_idx = illustration.fLazyAdd2DPoint(0.0, 0.3, false);
    var p12_idx = illustration.fLazyAdd2DPoint(1.5, 0.0, false);
    var p13_idx = illustration.fLazyAdd2DPoint(0.8, 0.7, false);
    illustration.fAdd2DLine(p12_idx, p11_idx, BLUE_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p13_idx, p12_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p13_idx, p11_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAddArc(p13_idx, p11_idx, p12_idx, radius, ANGLE_COLOR, 1, false);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var offset_idxs_10 = illustration.fCreateTextOffsetPoints(p11_idx, p12_idx, 0.6 , 0);
    illustration.fAddPixelEquation(offset_idxs_10.mean2D_idx, offset_idxs_10.quad2D_idx, zero_offset, 2, "wrt_to_text_point", "wrt_to_text_point");
    var offset_idxs_11 = illustration.fCreateTextOffsetPoints(p12_idx, p13_idx, 0.5, 0);
    illustration.fAddPixelEquation(offset_idxs_11.mean2D_idx, offset_idxs_11.quad2D_idx, zero_offset, 1, "wrt_to_text_point", "wrt_to_text_point");
    var offset_idxs_12 = illustration.fCreateTextOffsetPoints(p11_idx, p13_idx, 0.5, 1);
    illustration.fAddPixelEquation(offset_idxs_12.mean2D_idx, offset_idxs_12.quad2D_idx, zero_offset, 0, "wrt_to_text_point", "wrt_to_text_point");


    var p14_idx = illustration.fCreate2DPointFromLineSegment(p13_idx, p11_idx, radius*radius_factor_for_text);
    var p15_idx = illustration.fCreate2DPointFromLineSegment(p13_idx, p12_idx, radius*radius_factor_for_text);
    var offset_idxs_13 = illustration.fCreateTextOffsetPoints(p14_idx, p15_idx, 0.75, 0);
    illustration.fAddPixelEquation(offset_idxs_13.mean2D_idx, offset_idxs_13.quad2D_idx, zero_offset, 3, "wrt_to_text_point", "wrt_to_text_point");
}

//================================================================================
// The PYTHOGAREAN THEOREM canvas
//================================================================================
function fCH3_InitPythagoreanTheoremCanvas(figure_number_string, video_link_string)
{
    const right_angle_side = 0.1;
    var canvas;
    var illustration;
    canvas = document.getElementById("pythagorean_theorem_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, 0.1, -0.2, 1.8, 0.8, false, 0.1, -0.2, 1.8, 0.8, 0.43);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    //illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);

    var p11_idx = illustration.fLazyAdd2DPoint(0.3, 0.2, false);
    var p12_idx = illustration.fLazyAdd2DPoint(1.5, 0.0, false);
    var p13_idx = illustration.fLazyAdd2DPoint(0.8, 0.7, false);
    illustration.fAdd2DLine(p12_idx, p11_idx, BLUE_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p13_idx, p12_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p13_idx, p11_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var offset_idxs_10 = illustration.fCreateTextOffsetPoints(p11_idx, p12_idx, 0.6 , 0);
    illustration.fAddPixelEquation(offset_idxs_10.mean2D_idx, offset_idxs_10.quad2D_idx, zero_offset, 2, "wrt_to_text_point", "wrt_to_text_point");
    var offset_idxs_11 = illustration.fCreateTextOffsetPoints(p12_idx, p13_idx, 0.5, 0);
    illustration.fAddPixelEquation(offset_idxs_11.mean2D_idx, offset_idxs_11.quad2D_idx, zero_offset, 1, "wrt_to_text_point", "wrt_to_text_point");
    var offset_idxs_12 = illustration.fCreateTextOffsetPoints(p11_idx, p13_idx, 0.5, 1);
    illustration.fAddPixelEquation(offset_idxs_12.mean2D_idx, offset_idxs_12.quad2D_idx, zero_offset, 0, "wrt_to_text_point", "wrt_to_text_point");
    illustration.fCreateRightAngleLines(p13_idx, p11_idx, p12_idx, right_angle_side, ANGLE_COLOR, 1);
}

//================================================================================
// The PARALLELOGRAM LAW canvas
//================================================================================
function fCH3_InitParallelogramLawCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("parallelogram_law_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -0.2, -0.4, 1.8, 0.6, false, -0.2, -0.4, 1.6, 0.6, 0.75);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var p1_idx = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var p2_idx = illustration.fLazyAdd2DPoint(0.9, -0.3, true);
    var p3_idx = illustration.fLazyAdd2DPoint(0.5, 0.5, true);
    var p4_idx = illustration.fAdd2DVectors(p2_idx, p3_idx, false);
    illustration.fAdd2DLine(p1_idx, p2_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p1_idx, p3_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p2_idx, p4_idx, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(p3_idx, p4_idx, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(p1_idx, p4_idx, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p2_idx, p3_idx, HIGHLIGHT_VECTOR2_COLOR, 2, true, false, 1.0, 0.0);

    illustration.fAdd2DEquationNoPopLine(0, p3_idx, p1_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(1, p1_idx, p2_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(3, p2_idx, p3_idx, 0.7, 1.0);

    illustration.fAdd2DPixelEquationAtVectorEndPoint(2, p1_idx, p4_idx, 1.0);

}

//================================================================================
// The SIMPLE EXAMPLE canvas
//================================================================================
function fCH3_InitSimpleExampleCanvas(figure_number_string, video_link_string)
{
    const radius = 0.15;
    var canvas;
    var illustration;
    canvas = document.getElementById("simple_example_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

//    illustration = new SamIllustration3DObj(canvas, -1.875, -1.625, +1.875, +1.625, true, -1.75, -1.40, 1.75, 1.5, 1.0);   // coord space etc.
    illustration = new SamIllustration3DObj(canvas, -3.75, -3.25, +3.75, +3.25, true, -3.5, -2.8, 3.5, 2.8, 1.2);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 1.0;
    illustration.mSquareSize = 0.5;
    //illustration.fSetupSimple2DEventListeners();  // removed since we do not want the users to change the vectors in this example...
    // ...an alternative is to let the user change the vectors, but then, the vectors in the text should change as well.
    // Not sure it is worth spending a lot of time on that. Let's discuss this :)
    illustration.fSetVideoLink(video_link_string);

    var p0_idx = illustration.fLazyAdd2DPoint(0, 0, false);     // origin
    var p1_x =     illustration.fAdd1DPoint(+1.0, true);
    var p1_y =     illustration.fAdd1DPoint(+2.0, true);
    var p2_x =     illustration.fAdd1DPoint(+3.0, true);
    var p2_y =     illustration.fAdd1DPoint(+1.5, true);
    var p1_idx = illustration.fAdd2DPoint(p1_x, p1_y);          // first vector
    var p2_idx = illustration.fAdd2DPoint(p2_x, p2_y);          // second vector
    illustration.fAdd2DLine(p0_idx, p1_idx, "rgb(200,0,0)", 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p0_idx, p2_idx, "rgb(0,0,200)", 2, true, false, 1.0, 0.0);

    var e1 = illustration.fLazyAdd2DPoint(1.0, 0.0, false);
    var e2 = illustration.fLazyAdd2DPoint(0.0, 1.0, false);
    illustration.fAdd2DLine(p0_idx, e1, "rgb(0,200,0)", 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p0_idx, e2, "rgb(0,200,0)", 2, true, false, 1.0, 0.0);

    illustration.fAdd2DPixelEquationAtVectorEndPoint(0, p0_idx, p1_idx, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, p0_idx, p2_idx, 1.0);
    illustration.fAddArc(p0_idx, p1_idx, p2_idx, radius, ANGLE_COLOR, 1, false);

    illustration.fAdd2DPixelEquationAtVectorEndPoint(2, p0_idx, e1, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(3, p0_idx, e2, 1.0);
}

//================================================================================
// The INTERACTIVE DOT PRODUCT canvas
//================================================================================
function fCH3_InitInteractiveDotProductCanvas(figure_number_string, video_link_string)
{
    const radius = 0.15;
    var canvas;
    var illustration;
    canvas = document.getElementById("interactive_dotproduct_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.875, -1.625, +1.875, +1.625, true, -1.75, -1.40, 1.75, 1.5, 1.4);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.5;
    illustration.mSquareSize = 0.25;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var p0_idx = illustration.fLazyAdd2DPoint(0, 0, false);     // origin
    var p1_x =     illustration.fAdd1DPoint(+1.0, true);
    var p1_y =     illustration.fAdd1DPoint(+1.0, true);
    var p2_x =     illustration.fAdd1DPoint(+1.25, true);
    var p2_y =     illustration.fAdd1DPoint(-0.25, true);
    var p1_idx = illustration.fAdd2DPoint(p1_x, p1_y);          // first vector
    var p2_idx = illustration.fAdd2DPoint(p2_x, p2_y);          // second vector
    illustration.fAdd2DLine(p0_idx, p1_idx, "rgb(200,0,0)", 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p0_idx, p2_idx, "rgb(0,0,200)", 2, true, false, 1.0, 0.0);

    illustration.fAdd2DPixelEquationAtVectorEndPoint(0, p0_idx, p1_idx, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, p0_idx, p2_idx, 1.0);
    illustration.fAddArc(p0_idx, p1_idx, p2_idx, radius, ANGLE_COLOR, 1, false);

    // compute length of p1, and display it to the left
    var p1_x2   = illustration.fAddFunctionOfTwo1DPoints(p1_x, p1_x, SAM_FUNC_MUL, false);
    var p1_y2   = illustration.fAddFunctionOfTwo1DPoints(p1_y, p1_y, SAM_FUNC_MUL, false);
    var p1_len2 = illustration.fAddFunctionOfTwo1DPoints(p1_x2, p1_y2, SAM_FUNC_ADD, false);
    var p1_len  = illustration.fAddFunctionOfTwo1DPoints(p1_len2, 0, SAM_FUNC_SQRT, false);

    var p1_len_text_idx = illustration.fLazyAdd2DPoint(-1.2, -0.55, false);
    illustration.fAddText(p1_len_text_idx, p1_len_text_idx, BLACK_COLOR, [" = ",p1_len], 2, "left", "top");
    illustration.fAddPixelEquation(p1_len_text_idx, p1_len_text_idx, zero_offset, 2, "right", "top");

    var p2_x2   = illustration.fAddFunctionOfTwo1DPoints(p2_x, p2_x, SAM_FUNC_MUL, false);
    var p2_y2   = illustration.fAddFunctionOfTwo1DPoints(p2_y, p2_y, SAM_FUNC_MUL, false);
    var p2_len2 = illustration.fAddFunctionOfTwo1DPoints(p2_x2, p2_y2, SAM_FUNC_ADD, false);
    var p2_len  = illustration.fAddFunctionOfTwo1DPoints(p2_len2, 0, SAM_FUNC_SQRT, false);
    var p2_len_text_idx = illustration.fLazyAdd2DPoint(-1.2, -0.80, false);
    illustration.fAddText(p2_len_text_idx, p2_len_text_idx, BLACK_COLOR, [" = ",p2_len], 2, "left", "top");
    illustration.fAddPixelEquation(p2_len_text_idx, p2_len_text_idx, zero_offset, 3, "right", "top");

    // compute the dot product and display to the left
    var xmul_idx = illustration.fAddFunctionOfTwo1DPoints(p1_x, p2_x, SAM_FUNC_MUL, false);
    var ymul_idx = illustration.fAddFunctionOfTwo1DPoints(p1_y, p2_y, SAM_FUNC_MUL, false);
    var dotp_idx = illustration.fAddFunctionOfTwo1DPoints(xmul_idx, ymul_idx, SAM_FUNC_ADD, false);

    var p1_len_p2_len_idx = illustration.fAddFunctionOfTwo1DPoints(p1_len, p2_len, SAM_FUNC_MUL, false);    // ||p1||*||p2||

    var cos_idx = illustration.fAddFunctionOfTwo1DPoints(dotp_idx, p1_len_p2_len_idx, SAM_FUNC_DIV, false);    // dot(p1,p2) / ||p1||*||p2||
    var cos_text_idx = illustration.fLazyAdd2DPoint(-1.2, -1.05, false);
    illustration.fAddText(cos_text_idx, cos_text_idx, BLACK_COLOR, [" = ",cos_idx], 2, "left", "top");
    illustration.fAddPixelEquation(cos_text_idx, cos_text_idx, zero_offset, 4, "right", "top");

    var dot_text_idx = illustration.fLazyAdd2DPoint(-1.2, -1.30, false);
//    illustration.fAddText(dot_text_idx, dot_text_idx, BLACK_COLOR, ["dot(u,v) = ", dotp_idx], 2, "left", "wrt_to_text_point");

    var offset = illustration.fLazyAdd2DPoint(0,-5, false);
    illustration.fAddText(dot_text_idx, dot_text_idx, BLACK_COLOR, [" = ",dotp_idx], 2, "left", "top");
    illustration.fAddPixelEquation(dot_text_idx, dot_text_idx, offset, 5, "right", "top")

}

//================================================================================
// The SUM OF PROJECTION canvas
//================================================================================
function fCH3_InitSumOfProjectionCanvas(figure_number_string, video_link_string)
{
    const right_angle_side = 0.075;
    var canvas;
    var illustration;
    canvas = document.getElementById("sum_of_projection_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.2, -1.2, 1.8, 0.8, false, -0.2, -0.2, 1.8, 1.8, 1.2);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    // top: sum of projections
    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var orig_idx = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var v_idx = illustration.fLazyAdd2DPoint(1.75, 0.35, false);
    var u_idx = illustration.fLazyAdd2DPoint(0.4, 0.6, true);
    var w_idx = illustration.fLazyAdd2DPoint(0.94, 0.5, true);
    var pu_idx = illustration.fCreate2DProjection(u_idx, v_idx, false);
    var pw_idx = illustration.fCreate2DProjection(w_idx, v_idx, false);
    illustration.fCreateRightAngleLines(pu_idx, v_idx, u_idx, right_angle_side, ANGLE_COLOR, 1);
    illustration.fCreateRightAngleLines(pw_idx, v_idx, w_idx, right_angle_side, ANGLE_COLOR, 1);
    illustration.fAdd2DLine(orig_idx, v_idx, BLACK_COLOR, 3, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(orig_idx, u_idx, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(u_idx, w_idx, HIGHLIGHT_VECTOR2_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(u_idx, pu_idx, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(w_idx, pw_idx, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(orig_idx, pu_idx, HIGHLIGHT_VECTOR_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(pu_idx, pw_idx, HIGHLIGHT_VECTOR2_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAdd2DCirclePixelRadius(orig_idx, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);

    illustration.fAdd2DEquationNoPopLine(0, u_idx, orig_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(1, orig_idx, v_idx, 0.75, 1.0);
    illustration.fAdd2DEquationNoPopLine(2, w_idx, u_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(3, orig_idx, pu_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(4, pu_idx, pw_idx, 0.5, 1.0);

    // bottom: projection of sum
    var orig2_idx = illustration.fLazyAdd2DPoint(0.0, -1.0, false);
    var v2_idx = illustration.fAdd2DVectors(orig2_idx, v_idx, false);
    var uw2_idx = illustration.fAdd2DVectors(orig2_idx, w_idx, true);
    var puw2_idx = illustration.fAdd2DVectors(orig2_idx, pw_idx, false);
    illustration.fCreateRightAngleLines(puw2_idx, v2_idx, uw2_idx, right_angle_side, ANGLE_COLOR, 1);
    illustration.fAdd2DLine(orig2_idx, v2_idx, BLACK_COLOR, 3, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(orig2_idx, uw2_idx, HIGHLIGHT_VECTOR3_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(uw2_idx, puw2_idx, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(orig2_idx, puw2_idx, HIGHLIGHT_VECTOR3_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAdd2DCirclePixelRadius(orig2_idx, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);

    illustration.fAdd2DEquationNoPopLine(5, orig2_idx, v2_idx, 0.75, 1.0);
    illustration.fAdd2DEquationNoPopLine(6, uw2_idx, orig2_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(7, orig2_idx, puw2_idx, 0.5, 1.0);
}


//================================================================================
// The TRIANGLE INEQUALITY canvas
//================================================================================
function fCH3_InitTriangleInequalityCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("triangle_inequality_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.0, 0.0, 1.4, 0.9, false, -0.1, 0.0, 1.9, 0.9, 0.75);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);

    var p1_x =     illustration.fAdd1DPoint(0.0, false);
    var p1_y =     illustration.fAdd1DPoint(0.6, false);
    var p1_idx = illustration.fAdd2DPoint(p1_x, p1_y);

    var p2_x =     illustration.fAdd1DPoint(0.6, true);
    var p2_y =     illustration.fAdd1DPoint(0.1, true);
    var p2_idx = illustration.fAdd2DPoint(p2_x, p2_y);

    var p3_x =     illustration.fAdd1DPoint(1.2, true);
    var p3_y =     illustration.fAdd1DPoint(0.5, true);
    var p3_idx = illustration.fAdd2DPoint(p3_x, p3_y);         

    var ux = illustration.fAddFunctionOfTwo1DPoints(p2_x, p1_x, SAM_FUNC_SUB, false);
    var uy = illustration.fAddFunctionOfTwo1DPoints(p2_y, p1_y, SAM_FUNC_SUB, false);
    var ux_pow_2 = illustration.fAddFunctionOfTwo1DPoints(ux, ux, SAM_FUNC_MUL, false);
    var uy_pow_2 = illustration.fAddFunctionOfTwo1DPoints(uy, uy, SAM_FUNC_MUL, false);
    var u_length_squared = illustration.fAddFunctionOfTwo1DPoints(ux_pow_2, uy_pow_2, SAM_FUNC_ADD, false);
    var u_length = illustration.fAddFunctionOfTwo1DPoints(u_length_squared, 0, SAM_FUNC_SQRT, false);

    var vx = illustration.fAddFunctionOfTwo1DPoints(p3_x, p2_x, SAM_FUNC_SUB, false);
    var vy = illustration.fAddFunctionOfTwo1DPoints(p3_y, p2_y, SAM_FUNC_SUB, false);
    var vx_pow_2 = illustration.fAddFunctionOfTwo1DPoints(vx, vx, SAM_FUNC_MUL, false);
    var vy_pow_2 = illustration.fAddFunctionOfTwo1DPoints(vy, vy, SAM_FUNC_MUL, false);
    var v_length_squared = illustration.fAddFunctionOfTwo1DPoints(vx_pow_2, vy_pow_2, SAM_FUNC_ADD, false);
    var v_length = illustration.fAddFunctionOfTwo1DPoints(v_length_squared, 0, SAM_FUNC_SQRT, false);

    var sumx = illustration.fAddFunctionOfTwo1DPoints(p3_x, p1_x, SAM_FUNC_SUB, false);
    var sumy = illustration.fAddFunctionOfTwo1DPoints(p3_y, p1_y, SAM_FUNC_SUB, false);
    var sumx_pow_2 = illustration.fAddFunctionOfTwo1DPoints(sumx, sumx, SAM_FUNC_MUL, false);
    var sumy_pow_2 = illustration.fAddFunctionOfTwo1DPoints(sumy, sumy, SAM_FUNC_MUL, false);
    var sum_length_squared = illustration.fAddFunctionOfTwo1DPoints(sumx_pow_2, sumy_pow_2, SAM_FUNC_ADD, false);
    var sum_length = illustration.fAddFunctionOfTwo1DPoints(sum_length_squared, 0, SAM_FUNC_SQRT, false);

    var u_length_plus_v_length = illustration.fAddFunctionOfTwo1DPoints(u_length, v_length, SAM_FUNC_ADD, false);

    illustration.fAdd2DLine(p1_idx, p2_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p2_idx, p3_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p1_idx, p3_idx, HIGHLIGHT_VECTOR_COLOR, 3, true, false, 1.0, 0.0);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);

    illustration.fAdd2DEquationNoPopLine(0, p1_idx, p2_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(1, p2_idx, p3_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(2, p3_idx, p1_idx, 0.5, 1.0);

    var length_u_print = illustration.fLazyAdd2DPoint(-0.5, 0.55, false);
    illustration.fAddPixelEquation(length_u_print, length_u_print, zero_offset, 3, "right", "top");
    illustration.fAddText(length_u_print, length_u_print, BLACK_COLOR, [" = ", u_length], 2, "left", "top");

    var length_v_print = illustration.fLazyAdd2DPoint(-0.5, 0.40, false);
    illustration.fAddPixelEquation(length_v_print, length_v_print, zero_offset, 4, "right", "top");
    illustration.fAddText(length_v_print, length_v_print, BLACK_COLOR, [" = ", v_length], 2, "left", "top");

    var length_u_plus_v_print = illustration.fLazyAdd2DPoint(-0.5, 0.7, false);
    illustration.fAddPixelEquation(length_u_plus_v_print, length_u_plus_v_print, zero_offset, 5, "right", "top");
    illustration.fAddText(length_u_plus_v_print, length_u_plus_v_print, BLACK_COLOR, [" = ", sum_length], 2, "left", "top");

    var length_u_plus_length_v_print = illustration.fLazyAdd2DPoint(-0.5, 0.25, false);
    illustration.fAddPixelEquation(length_u_plus_length_v_print, length_u_plus_length_v_print, zero_offset, 6, "right", "top");
    illustration.fAddText(length_u_plus_length_v_print, length_u_plus_length_v_print, BLACK_COLOR, [" = ", u_length_plus_v_length], 2, "left", "top");
}

//================================================================================
// The TRIANGLE CENTER canvas
//================================================================================
function fCH3_InitTriangleCenterCanvas(figure_number_string, video_link_string)
{
    const right_angle_side = 0.06;
    var canvas;
    var illustration;
    canvas = document.getElementById("triangle_center_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -0.2, -0.2, 1.2, 1.0, false, -0.2, -0.2, 1.2, 1.0, 0.70);
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);

    var U = illustration.fLazyAdd2DPoint(0.0, 0.0, true);
    var V = illustration.fLazyAdd2DPoint(1.0, 0.0, true);
    var W = illustration.fLazyAdd2DPoint(0.6, 0.8, true);
    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);

    var VU = illustration.fSub2DVectors(V,U);
    var WV = illustration.fSub2DVectors(W,V);
    var UW = illustration.fSub2DVectors(U,W);
    var VUd = illustration.fRotate2DVectorBy90Deg(VU);
    var WVd = illustration.fRotate2DVectorBy90Deg(WV);
    var UWd = illustration.fRotate2DVectorBy90Deg(UW);
    var hVU = illustration.fIntersect2DLines(W, VUd, V, VU);
    var hWV = illustration.fIntersect2DLines(U, WVd, W, WV);
    var hUW = illustration.fIntersect2DLines(V, UWd, U, UW);

    var C = illustration.fIntersect2DLines(V, UWd, U, WVd);

    // draw triangle
    illustration.fAdd2DLine(U, V, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(V, W, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(W, U, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DCirclePixelRadius(U, 4, 0.0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(V, 4, 0.0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(W, 4, 0.0, BLACK_COLOR, GRAY_COLOR, true);

    // add heights
    illustration.fAdd2DLine(U, hWV, GRAY_COLOR, 1, false, false, 1.0, 0.0);
    illustration.fCreateRightAngleLines(hWV, U, V, right_angle_side, ANGLE_COLOR, 1);
    illustration.fAdd2DLine(V, hUW, GRAY_COLOR, 1, false, false, 1.0, 0.0);
    illustration.fCreateRightAngleLines(hUW, V, W, right_angle_side, ANGLE_COLOR, 1);
    illustration.fAdd2DLine(W, hVU, GRAY_COLOR, 1, false, false, 1.0, 0.0);
    illustration.fCreateRightAngleLines(hVU, W, U, right_angle_side, ANGLE_COLOR, 1);

    // adding these as well: useful when the orthocenter is outside the triangle
    illustration.fAdd2DLine(U, C, GRAY_COLOR, 1, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(V, C, GRAY_COLOR, 1, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(W, C, GRAY_COLOR, 1, false, false, 1.0, 0.0);


    // add U, V, W
    illustration.fAdd2DPixelEquationAtVectorEndPoint(0, hWV, U, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, hUW, V, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(2, hWV, W, 1.0);

    var C_vec_start = illustration.fLazyAdd2DPoint(0.3, 0.8, false);
    illustration.fAdd2DLine(C_vec_start, C, LIGHT_BLUE_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAdd2DCirclePixelRadius(C, 5, 0.0, BLACK_COLOR, RED_COLOR, true);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(6, C, C_vec_start, 1.0);


    var offset = illustration.fLazyAdd2DPoint(0,-3,false);
    var offset_idxs_01 = illustration.fCreateTextOffsetPoints(U, C, 0.6, 1);
    illustration.fAddPixelEquation(offset_idxs_01.mean2D_idx, offset_idxs_01.quad2D_idx, offset, 3, "wrt_to_text_point", "wrt_to_text_point");
    var offset_idxs_02 = illustration.fCreateTextOffsetPoints(V, C, 0.6, 0);
    illustration.fAddPixelEquation(offset_idxs_02.mean2D_idx, offset_idxs_02.quad2D_idx, offset, 4, "wrt_to_text_point", "wrt_to_text_point");
    var offset_idxs_03 = illustration.fCreateTextOffsetPoints(W, C, 0.6, 0);
    illustration.fAddPixelEquation(offset_idxs_03.mean2D_idx, offset_idxs_03.quad2D_idx, zero_offset, 5, "wrt_to_text_point", "wrt_to_text_point");
}

//================================================================================
// The TRIANGLE AREA canvas
//================================================================================
function fCH3_InitTriangleAreaCanvas(figure_number_string, video_link_string)
{
    const radius = 0.25;
    const radius_factor_for_text = 1.3;
    var canvas;
    var illustration;
    canvas = document.getElementById("triangle_area_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.2, -0.2, 1.8, 1.4, false, -0.2, -0.2, 1.8, 1.3, 0.9);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);

    const x = 1.6;
    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var p1_idx = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var p2_idx = illustration.fLazyAdd2DPoint(x, 0.0, false);

    var p3_x = illustration.fAdd1DPoint(1.2, true);
    var p3_y = illustration.fAdd1DPoint(1.1, true);
    var zero = illustration.fAdd1DPoint(0.0, false);
    var p3_idx = illustration.fAdd2DPoint(p3_x, p3_y);

    var p6_idx = illustration.fAdd2DPoint(p3_x, zero);
    illustration.fAdd2DLine(p3_idx, p6_idx, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(p2_idx, p3_idx, GRAY_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(p1_idx, p2_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p1_idx, p3_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAddArc(p1_idx, p2_idx, p3_idx, radius, ANGLE_COLOR, 1, false);

    illustration.fAdd2DPixelEquationAtVectorEndPoint(0, p2_idx, p1_idx, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, p1_idx, p2_idx, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(2, p6_idx, p3_idx, 1.0);
    illustration.fAdd2DEquationNoPopLine(3, p1_idx, p2_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(4, p3_idx, p1_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(5, p3_idx, p6_idx, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopRadius(6, p1_idx, p2_idx, p3_idx, radius, radius_factor_for_text);

    illustration.fAdd2DCirclePixelRadius(p1_idx, 4.0, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(p2_idx, 4.0, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(p3_idx, 4.0, 0.0, BLACK_COLOR, BLACK_COLOR, true);
}


//================================================================================
// The STRAIGHT LINE canvas
//================================================================================
function fCH3_InitStraightLineCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("straight_line_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.2, 0.0, 1.8, 0.9, false, -0.2, 0.0, 1.8, 0.9, 0.5);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetVideoLink(video_link_string);


    var dir_start_idx = illustration.fLazyAdd2DPoint(0.4, 0.3, false);
    var dir_end_idx = illustration.fLazyAdd2DPoint(1.2, 0.5, false);
    var line_start_idx = illustration.fLazyAdd2DPoint(-0.2, 0.15, false);
    var line_end_idx = illustration.fLazyAdd2DPoint(1.8, 0.65, false);
    var p1_idx = illustration.fLazyAdd2DPoint(1.6, 0.6, false);
    var p2_idx = illustration.fLazyAdd2DPoint(0.0, 0.2, false);
    var p3_idx = illustration.fLazyAdd2DPoint(0.8, 0.2, false);

    var above_dir_start_idx = illustration.fLazyAdd2DPoint(0.4, 0.325, false);
    var below_p1_idx = illustration.fLazyAdd2DPoint(1.6, 0.575, false);
    var below_p2_idx = illustration.fLazyAdd2DPoint(0.0, 0.175, false);
    var below_p3_idx = illustration.fLazyAdd2DPoint(0.8, 0.175, false);

    illustration.fAdd2DLine(line_start_idx, line_end_idx, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(dir_start_idx, dir_end_idx, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);

    illustration.fAdd2DCirclePixelRadius(dir_start_idx, 4, 0.0, BLACK_COLOR, HIGHLIGHT_VECTOR_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(p1_idx, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(p2_idx, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(p3_idx, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);

    var offset_idxs_00 = illustration.fCreateTextOffsetPoints(dir_start_idx, dir_end_idx, 0.5, 1);
    illustration.fAddBoldText(offset_idxs_00.mean2D_idx, offset_idxs_00.quad2D_idx, HIGHLIGHT_VECTOR_COLOR, ["d"], 0, "wrt_to_text_point", "wrt_to_text_point");
    illustration.fAddItalicText(above_dir_start_idx, above_dir_start_idx, HIGHLIGHT_VECTOR_COLOR, ["S"], 0, "center", "bottom");
    illustration.fAddItalicText(below_p1_idx, below_p1_idx, BLACK_COLOR, ["P"], 0, "center", "top");
    illustration.fAddItalicText(below_p2_idx, below_p2_idx, BLACK_COLOR, ["Q"], 0, "center", "top");
    illustration.fAddItalicText(below_p3_idx, below_p3_idx, BLACK_COLOR, ["R"], 0, "center", "top");
}

//================================================================================
// The LINE 123D canvas
//================================================================================
function fCH3_InitLine123DCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("line_123D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.4, -0.3, +0.4, +0.3, false, -1.75, -1.40, 1.75, 1.5, 1.25);   // coord space etc.

    var camera3 = new SamCameraObj(canvas,new Vec3(3.0, 2.0, 7.0), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 1.0, 0.0), 1.0);
    illustration.fSetupCameras([
        new SamCameraObj(canvas,new Vec3(0.0, 0.0, 7.0), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0),
        new SamCameraObj(canvas,new Vec3(0.0, 0.0, 7.0), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0),
        camera3
    ]);
    camera3.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);


    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    // the points for the X-, Y-, and Z-axis
    var O_idx = illustration.fLazyAdd3DPoint(0.0, 0.0, 0.0, false);
    var X_idx = illustration.fLazyAdd3DPoint(1.0, 0.0, 0.0, false);
    var Y_idx = illustration.fLazyAdd3DPoint(0.0, 1.0, 0.0, false);
    var Z_idx = illustration.fLazyAdd3DPoint(0.0, 0.0, 1.0, false);

    // connect the slider to the t-value (for the line equation: S + t*d, where d is the direction vector)
    var t_idx = illustration.fAdd1DPoint(1.5, false);
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[0] = t_idx;

    var zero_idx    = illustration.fAdd1DPoint(0.0, false);
    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var dy_offset = illustration.fLazyAdd2DPoint(0,-6,false);

    //================================================
    // set up everything for 1D
    //================================================
    var minusX_idx = illustration.fLazyAdd3DPoint(-5.0, 0.0, 0.0, false);
    var plusX_idx = illustration.fLazyAdd3DPoint(+5.0, 0.0, 0.0, false);
    var big_X_axis_idx = illustration.fAdd3DLine(minusX_idx, plusX_idx, LIGHT_GRAY_COLOR, 1, false, false, 6.0, 3.0);
    //illustration.fAdd3DLine(O_idx, X_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    var S_1D_x   = illustration.fAdd1DPoint(0.0, true);                                           // Capital letters are POINTS
    var S_1D_nomove_x = illustration.fAddFunctionOfTwo1DPoints(S_1D_x, S_1D_x, SAM_FUNC_COPY, false);
    var S_1D_y   = illustration.fAdd1DPoint(0.0, false);
    var S_1D_z   = illustration.fAdd1DPoint(0.0, false);
    var S_1D_idx = illustration.fAdd3DPoint(S_1D_x, S_1D_y, S_1D_z);
    var d_1D_x   = illustration.fAdd1DPoint(1.0, true);                                                  // direction vector for 1D
    var D_1D_x   = illustration.fAddFunctionOfTwo1DPoints(S_1D_nomove_x, d_1D_x, SAM_FUNC_ADD, true);     // D = S + d (in 1D)
    var D_1D_idx = illustration.fAdd3DPoint(D_1D_x, S_1D_y, S_1D_z);
    var circle_1D_idx   = illustration.fAdd3DCirclePixelRadius(S_1D_idx, 4, 0.0, BLACK_COLOR, HIGHLIGHT_VECTOR_COLOR, true);
    var line_1D_idx     = illustration.fAdd3DLine(S_1D_idx, D_1D_idx, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    var d_scaled_1D_x   = illustration.fAddFunctionOfTwo1DPoints(d_1D_x, t_idx, SAM_FUNC_MUL, false);               // d*t
    var P_1D_x          = illustration.fAddFunctionOfTwo1DPoints(d_scaled_1D_x, S_1D_x, SAM_FUNC_ADD, false);       // S + d*t
    var P_1D_idx        = illustration.fAdd3DPoint(P_1D_x, S_1D_y, S_1D_z);
    var P_circle_1D_idx = illustration.fAdd3DCirclePixelRadius(P_1D_idx, 6, 0.0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fSetVisibilityBooleans(circle_1D_idx,   [true, false]);
    illustration.fSetVisibilityBooleans(line_1D_idx,     [true, false]);
    illustration.fSetVisibilityBooleans(P_circle_1D_idx, [true, false]);
    illustration.fSetVisibilityBooleans(big_X_axis_idx, [true, true, false]);

    var txt_offset, obj;

    obj = illustration.fAdd3DEquationNoPopLine(0, minusX_idx, plusX_idx, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [true, false]);

//    txt_offset = illustration.fCreateTextOffsetPoint3D(P_1D_idx, P_1D_idx, 0.0);
//    obj = illustration.fAdd3DPixelEquation(txt_offset, P_1D_idx, P_1D_idx, 0, dy_offset, 1, "center", "top");
    obj = illustration.fAdd3DEquationNoPopLine(1, minusX_idx, P_1D_idx, 1.0, 1.0);
    illustration.fSetVisibilityBooleans(obj, [true, false]);


//    txt_offset = illustration.fCreateTextOffsetPoint3D(S_1D_idx, D_1D_idx, 0.5);
//    obj = illustration.fAdd3DPixelEquation(txt_offset, S_1D_idx, D_1D_idx, 0, dy_offset, 2, "center", "top");
    obj = illustration.fAdd3DEquationNoPopLine(2, S_1D_idx, D_1D_idx, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [true, false]);

    //================================================
    // set up everything for 2D
    //================================================
    var minusY_idx = illustration.fLazyAdd3DPoint(0.0, -5.0, 0.0, false);
    var plusY_idx = illustration.fLazyAdd3DPoint(0.0, +5.0, 0.0, false);
    var gray_y_axis_idx = illustration.fAdd3DLine(minusY_idx, plusY_idx, LIGHT_GRAY_COLOR, 1, false, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(gray_y_axis_idx, [false, true, false]);

    var S_2D_x   = illustration.fAdd1DPoint(-0.25, true);                                           // Capital letters are POINTS
    var S_2D_y   = illustration.fAdd1DPoint(-0.5,  true);
    var S_2D_nomove_x = illustration.fAddFunctionOfTwo1DPoints(S_2D_x, S_2D_x, SAM_FUNC_COPY, false);
    var S_2D_nomove_y = illustration.fAddFunctionOfTwo1DPoints(S_2D_y, S_2D_y, SAM_FUNC_COPY, false);
    var S_2D_z   = illustration.fAdd1DPoint(0.0,   false);
    var S_2D_idx = illustration.fAdd3DPoint(S_2D_x, S_2D_y, S_2D_z);
    var d_2D_x   = illustration.fAdd1DPoint(1.0, true);                                            // direction vector for 2D
    var d_2D_y   = illustration.fAdd1DPoint(0.5, true);                                            // direction vector for 2D
    var D_2D_x   = illustration.fAddFunctionOfTwo1DPoints(S_2D_nomove_x, d_2D_x, SAM_FUNC_ADD, true);     // D = S + d (in 2D)
    var D_2D_y   = illustration.fAddFunctionOfTwo1DPoints(S_2D_nomove_y, d_2D_y, SAM_FUNC_ADD, true);     // D = S + d (in 2D)
    var D_2D_idx = illustration.fAdd3DPoint(D_2D_x, D_2D_y, S_1D_z);

    var normalized_d_2D = illustration.fCreateNormalized2DVectorIdx(d_2D_x,d_2D_y);
    const factor = 10.0;
    var factor_idx   = illustration.fAdd1DPoint(factor, false);
    var d_2D_scaled_x = illustration.fAddFunctionOfTwo1DPoints(normalized_d_2D.x_idx, factor_idx, SAM_FUNC_MUL, false);
    var d_2D_scaled_y = illustration.fAddFunctionOfTwo1DPoints(normalized_d_2D.y_idx, factor_idx, SAM_FUNC_MUL, false);
    // create infinite line...
    var neg_2D_x = illustration.fAddFunctionOfTwo1DPoints(S_2D_x, d_2D_scaled_x, SAM_FUNC_SUB, false);
    var neg_2D_y = illustration.fAddFunctionOfTwo1DPoints(S_2D_y, d_2D_scaled_y, SAM_FUNC_SUB, false);
    var pos_2D_x = illustration.fAddFunctionOfTwo1DPoints(S_2D_x, d_2D_scaled_x, SAM_FUNC_ADD, false);
    var pos_2D_y = illustration.fAddFunctionOfTwo1DPoints(S_2D_y, d_2D_scaled_y, SAM_FUNC_ADD, false);
    var neg_2D_idx = illustration.fAdd3DPoint(neg_2D_x, neg_2D_y, S_1D_z);
    var pos_2D_idx = illustration.fAdd3DPoint(pos_2D_x, pos_2D_y, S_1D_z);

    var long_line_2D_idx = illustration.fAdd3DLine(neg_2D_idx, pos_2D_idx, GRAY_COLOR, 1, false, false, 6.0, 3.0);

    var circle_2D_idx   = illustration.fAdd3DCirclePixelRadius(S_2D_idx, 4, 0.0, BLACK_COLOR, HIGHLIGHT_VECTOR_COLOR, true);
    var line_2D_idx     = illustration.fAdd3DLine(S_2D_idx, D_2D_idx, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    var d_scaled_2D_x   = illustration.fAddFunctionOfTwo1DPoints(d_2D_x, t_idx, SAM_FUNC_MUL, false);               // d*t
    var d_scaled_2D_y   = illustration.fAddFunctionOfTwo1DPoints(d_2D_y, t_idx, SAM_FUNC_MUL, false);               // d*t
    var P_2D_x          = illustration.fAddFunctionOfTwo1DPoints(d_scaled_2D_x, S_2D_x, SAM_FUNC_ADD, false);       // S + d*t
    var P_2D_y          = illustration.fAddFunctionOfTwo1DPoints(d_scaled_2D_y, S_2D_y, SAM_FUNC_ADD, false);       // S + d*t
    var P_2D_idx        = illustration.fAdd3DPoint(P_2D_x, P_2D_y, S_1D_z);
    var P_circle_2D_idx = illustration.fAdd3DCirclePixelRadius(P_2D_idx, 6, 0.0, BLACK_COLOR, GRAY_COLOR, true);

    illustration.fSetVisibilityBooleans(circle_2D_idx,    [false, true, false]);
    illustration.fSetVisibilityBooleans(line_2D_idx,      [false, true, false]);
    illustration.fSetVisibilityBooleans(P_circle_2D_idx,  [false, true, false]);
    illustration.fSetVisibilityBooleans(long_line_2D_idx, [false, true, false]);

    obj = illustration.fAdd3DEquationNoPopLine(3, neg_2D_idx, pos_2D_idx, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true, false]);
    obj = illustration.fAdd3DEquationNoPopLine(4, neg_2D_idx, P_2D_idx, 1.0, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true, false]);
    obj = illustration.fAdd3DEquationNoPopLine(5, S_2D_idx, D_2D_idx, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true, false]);

    //================================================
    // set up everything for 3D
    //================================================
    var p1_idx = illustration.fLazyAdd3DPoint(-2.0, 0.0, -2.0, false);
    var p2_idx = illustration.fLazyAdd3DPoint(+2.0, 0.0, -2.0, false);
    var p3_idx = illustration.fLazyAdd3DPoint(+2.0, 0.0, +2.0, false);
    var p4_idx = illustration.fLazyAdd3DPoint(-2.0, 0.0, +2.0, false);
    var plane_idx = illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 2.5, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);
    illustration.fSetVisibilityBooleans(plane_idx, [false, false, true]);

    var S_3D_x   = illustration.fAdd1DPoint(-0.25, true);                                           // Capital letters are POINTS
    var S_3D_y   = illustration.fAdd1DPoint(1.25,  true);
    var S_3D_z   = illustration.fAdd1DPoint(-0.25, true);
    var S_3D_nomove_x = illustration.fAddFunctionOfTwo1DPoints(S_3D_x, S_3D_x, SAM_FUNC_COPY, false);
    var S_3D_nomove_y = illustration.fAddFunctionOfTwo1DPoints(S_3D_y, S_3D_y, SAM_FUNC_COPY, false);
    var S_3D_nomove_z = illustration.fAddFunctionOfTwo1DPoints(S_3D_z, S_3D_z, SAM_FUNC_COPY, false);
    var S_3D_idx = illustration.fAdd3DPoint(S_3D_x, S_3D_y, S_3D_z);
    var d_3D_x   = illustration.fAdd1DPoint(0.4, true);                                            // direction vector for 3D
    var d_3D_y   = illustration.fAdd1DPoint(0.6, true);                                            // direction vector for 3D
    var d_3D_z   = illustration.fAdd1DPoint(-0.5, true);                                            // direction vector for 3D
    var D_3D_x   = illustration.fAddFunctionOfTwo1DPoints(S_3D_nomove_x, d_3D_x, SAM_FUNC_ADD, true);     // D = S + d (in 3D)
    var D_3D_y   = illustration.fAddFunctionOfTwo1DPoints(S_3D_nomove_y, d_3D_y, SAM_FUNC_ADD, true);     // D = S + d (in 3D)
    var D_3D_z   = illustration.fAddFunctionOfTwo1DPoints(S_3D_nomove_z, d_3D_z, SAM_FUNC_ADD, true);     // D = S + d (in 3D)
    var D_3D_idx = illustration.fAdd3DPoint(D_3D_x, D_3D_y, D_3D_z);

    const factor3D = 5.0;
    var factor3D_idx   = illustration.fAdd1DPoint(factor3D, false);
    var normalized_d_3D = illustration.fCreateNormalized3DVectorIdx(d_3D_x, d_3D_y, d_3D_z);
    var d_3D_scaled_x = illustration.fAddFunctionOfTwo1DPoints(normalized_d_3D.x_idx, factor3D_idx, SAM_FUNC_MUL, false);
    var d_3D_scaled_y = illustration.fAddFunctionOfTwo1DPoints(normalized_d_3D.y_idx, factor3D_idx, SAM_FUNC_MUL, false);
    var d_3D_scaled_z = illustration.fAddFunctionOfTwo1DPoints(normalized_d_3D.z_idx, factor3D_idx, SAM_FUNC_MUL, false);
    // create infinite line...
    var neg_3D_x = illustration.fAddFunctionOfTwo1DPoints(S_3D_x, d_3D_scaled_x, SAM_FUNC_SUB, false);
    var neg_3D_y = illustration.fAddFunctionOfTwo1DPoints(S_3D_y, d_3D_scaled_y, SAM_FUNC_SUB, false);
    var neg_3D_z = illustration.fAddFunctionOfTwo1DPoints(S_3D_z, d_3D_scaled_z, SAM_FUNC_SUB, false);
    var pos_3D_x = illustration.fAddFunctionOfTwo1DPoints(S_3D_x, d_3D_scaled_x, SAM_FUNC_ADD, false);
    var pos_3D_y = illustration.fAddFunctionOfTwo1DPoints(S_3D_y, d_3D_scaled_y, SAM_FUNC_ADD, false);
    var pos_3D_z = illustration.fAddFunctionOfTwo1DPoints(S_3D_z, d_3D_scaled_z, SAM_FUNC_ADD, false);
    var neg_3D_idx = illustration.fAdd3DPoint(neg_3D_x, neg_3D_y, neg_3D_z);
    var pos_3D_idx = illustration.fAdd3DPoint(pos_3D_x, pos_3D_y, pos_3D_z);
    var long_line_3D_idx = illustration.fAdd3DLine(neg_3D_idx, pos_3D_idx, GRAY_COLOR, 1, false, false, 6.0, 3.0);

    var circle_3D_idx   = illustration.fAdd3DCirclePixelRadius(S_3D_idx, 4, 0.0, BLACK_COLOR, HIGHLIGHT_VECTOR_COLOR, true);
    var line_3D_idx     = illustration.fAdd3DLine(S_3D_idx, D_3D_idx, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    var d_scaled_3D_x   = illustration.fAddFunctionOfTwo1DPoints(d_3D_x, t_idx, SAM_FUNC_MUL, false);               // d*t
    var d_scaled_3D_y   = illustration.fAddFunctionOfTwo1DPoints(d_3D_y, t_idx, SAM_FUNC_MUL, false);               // d*t
    var d_scaled_3D_z   = illustration.fAddFunctionOfTwo1DPoints(d_3D_z, t_idx, SAM_FUNC_MUL, false);               // d*t
    var P_3D_x          = illustration.fAddFunctionOfTwo1DPoints(d_scaled_3D_x, S_3D_x, SAM_FUNC_ADD, false);       // S + d*t
    var P_3D_y          = illustration.fAddFunctionOfTwo1DPoints(d_scaled_3D_y, S_3D_y, SAM_FUNC_ADD, false);       // S + d*t
    var P_3D_z          = illustration.fAddFunctionOfTwo1DPoints(d_scaled_3D_z, S_3D_z, SAM_FUNC_ADD, false);       // S + d*t
    var P_3D_idx        = illustration.fAdd3DPoint(P_3D_x, P_3D_y, P_3D_z);
    var P_3D_proj_idx   = illustration.fAdd3DPoint(P_3D_x, zero_idx, P_3D_z);
    var P_circle_3D_idx = illustration.fAdd3DCirclePixelRadius(P_3D_idx, 6, 0.0, BLACK_COLOR, GRAY_COLOR, true);
    var proj_line_idx   = illustration.fAdd3DLine(P_3D_idx, P_3D_proj_idx, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    var S_3D_x_copy     = illustration.fAddFunctionOfTwo1DPoints(S_3D_x, S_3D_x, SAM_FUNC_COPY, false);
    var S_3D_z_copy     = illustration.fAddFunctionOfTwo1DPoints(S_3D_z, S_3D_z, SAM_FUNC_COPY, false);
    var S_3D_proj_idx   = illustration.fAdd3DPoint(S_3D_x_copy, zero_idx, S_3D_z_copy);
    var projS_line_idx  = illustration.fAdd3DLine(S_3D_idx, S_3D_proj_idx, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    var projproj_line_idx  = illustration.fAdd3DLine(P_3D_proj_idx, S_3D_proj_idx, GRAY_COLOR, 1, false, true, 6.0, 3.0);


    illustration.fSetVisibilityBooleans(circle_3D_idx,    [false, false, true]);
    illustration.fSetVisibilityBooleans(line_3D_idx,      [false, false, true]);
    illustration.fSetVisibilityBooleans(proj_line_idx,    [false, false, true]);
    illustration.fSetVisibilityBooleans(projS_line_idx,   [false, false, true]);
    illustration.fSetVisibilityBooleans(projproj_line_idx,[false, false, true]);
    illustration.fSetVisibilityBooleans(P_circle_3D_idx,  [false, false, true]);
    illustration.fSetVisibilityBooleans(long_line_3D_idx, [false, false, true]);

    var t_pos_idx = illustration.fLazyAdd2DPoint(-0.35, -0.25, false);
    var t_offset = illustration.fLazyAdd2DPoint(-2,-2);
    illustration.fAddPixelEquation(t_pos_idx, t_pos_idx, t_offset, 9, "right", "bottom");
    illustration.fAddItalicText(t_pos_idx, t_pos_idx, BLACK_COLOR, [" = ", t_idx], 2, "left", "bottom");

    var X_axis_idx = illustration.fAdd3DLine(O_idx, X_idx, BLACK_COLOR, 1, true, false, 1.0, 0.0);
    var Y_axis_idx = illustration.fAdd3DLine(O_idx, Y_idx, BLACK_COLOR, 1, true, false, 1.0, 0.0);
    var Z_axis_idx = illustration.fAdd3DLine(O_idx, Z_idx, BLACK_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(X_axis_idx, [false, false, true]);
    illustration.fSetVisibilityBooleans(Y_axis_idx, [false, false, true]);
    illustration.fSetVisibilityBooleans(Z_axis_idx, [false, false, true]);


    // grid in Z
    var l11_idx = illustration.fLazyAdd3DPoint(0.0, 0.0, -2.0, false);
    var l12_idx = illustration.fLazyAdd3DPoint(0.0, 0.0, +2.0, false);
    var l21_idx = illustration.fLazyAdd3DPoint(-1.0, 0.0, -2.0, false);
    var l22_idx = illustration.fLazyAdd3DPoint(-1.0, 0.0, +2.0, false);
    var l31_idx = illustration.fLazyAdd3DPoint(+1.0, 0.0, -2.0, false);
    var l32_idx = illustration.fLazyAdd3DPoint(+1.0, 0.0, +2.0, false);

    var l11_12_idx  = illustration.fAdd3DLine(l11_idx, l12_idx, LIGHT_GRAY_COLOR, 1, false, false, 6.0, 3.0);
    var l21_22_idx  = illustration.fAdd3DLine(l21_idx, l22_idx, LIGHT_GRAY_COLOR, 1, false, false, 6.0, 3.0);
    var l31_32_idx  = illustration.fAdd3DLine(l31_idx, l32_idx, LIGHT_GRAY_COLOR, 1, false, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(l11_12_idx, [false, false, true]);
    illustration.fSetVisibilityBooleans(l21_22_idx, [false, false, true]);
    illustration.fSetVisibilityBooleans(l31_32_idx, [false, false, true]);

    // grid in Z
    var l41_idx = illustration.fLazyAdd3DPoint(-2.0, 0.0, 0.0, false);
    var l42_idx = illustration.fLazyAdd3DPoint(+2.0, 0.0, 0.0, false);
    var l51_idx = illustration.fLazyAdd3DPoint(-2.0, 0.0, -1.0, false);
    var l52_idx = illustration.fLazyAdd3DPoint(+2.0, 0.0, -1.0, false);
    var l61_idx = illustration.fLazyAdd3DPoint(-2.0, 0.0, +1.0, false);
    var l62_idx = illustration.fLazyAdd3DPoint(+2.0, 0.0, +1.0, false);

    var l41_42_idx  = illustration.fAdd3DLine(l41_idx, l42_idx, LIGHT_GRAY_COLOR, 1, false, false, 6.0, 3.0);
    var l51_52_idx  = illustration.fAdd3DLine(l51_idx, l52_idx, LIGHT_GRAY_COLOR, 1, false, false, 6.0, 3.0);
    var l61_62_idx  = illustration.fAdd3DLine(l61_idx, l62_idx, LIGHT_GRAY_COLOR, 1, false, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(l41_42_idx, [false, false, true]);
    illustration.fSetVisibilityBooleans(l51_52_idx, [false, false, true]);
    illustration.fSetVisibilityBooleans(l61_62_idx, [false, false, true]);

    obj = illustration.fAdd3DEquationNoPopLine(6, S_3D_idx, D_3D_idx, 0.0, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);
    obj = illustration.fAdd3DEquationNoPopLine(7, neg_3D_idx, P_3D_idx, 1.0, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);
    obj = illustration.fAdd3DEquationNoPopLine(8, S_3D_idx, D_3D_idx, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);

    var first_and_second_pos = illustration.fLazyAdd3DPoint(0.5, 1.8, 0.0, false);
    obj = illustration.fAdd3DPixelEquation(first_and_second_pos, first_and_second_pos, first_and_second_pos, 0, zero_offset, 10, "wrt_to_text_point", "wrt_to_text_point");
    illustration.fSetVisibilityBooleans(obj, [true, true, false]);

    var third_pos = illustration.fLazyAdd3DPoint(0.0, 3.0, 0.0, false);
    obj = illustration.fAdd3DPixelEquation(third_pos, third_pos, third_pos, 0, zero_offset, 11, "wrt_to_text_point", "wrt_to_text_point");
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);

}

//================================================================================
// The EDGE EQUATION canvas
//================================================================================
function fCH3_InitEdgeEquationCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("edge_equation_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.875, -1.0, +1.875, +1.0, false, -1.75, -1.20, 1.75, 1.5, 0.9);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.5;
    illustration.mSquareSize = 0.25;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero =   illustration.fAdd1DPoint(0.0, false);
    var S_x =   illustration.fAdd1DPoint(0.0, true);        // Capital letters are POINTS
    var S_y =   illustration.fAdd1DPoint(0.0, true);
    var S_idx = illustration.fAdd2DPoint(S_x, S_y);         // So, S_idx is referring to a point

    // note that S can be moved, but S_nomove is a copy of S, but it cannot move...
    //... this is to make sure that S can move, and that the normal direction can be rotated
    var S_nomove_x = illustration.fAddFunctionOfTwo1DPoints(S_x, S_x, SAM_FUNC_COPY, false);
    var S_nomove_y = illustration.fAddFunctionOfTwo1DPoints(S_y, S_y, SAM_FUNC_COPY, false);

    // the normal vector...
    var n_x =   illustration.fAdd1DPoint(-0.25, true);
    var n_y =   illustration.fAdd1DPoint(+0.75, true);

    var N_x = illustration.fAddFunctionOfTwo1DPoints(n_x, S_nomove_x, SAM_FUNC_ADD, true);    // this is the position of the end point of the normal
    var N_y = illustration.fAddFunctionOfTwo1DPoints(n_y, S_nomove_y, SAM_FUNC_ADD, true);
    var N_idx = illustration.fAdd2DPoint(N_x, N_y);         // n_idx is vector,

    // compute length of normal vector
    var n_x2   = illustration.fAddFunctionOfTwo1DPoints(n_x, n_x, SAM_FUNC_MUL, false);
    var n_y2   = illustration.fAddFunctionOfTwo1DPoints(n_y, n_y, SAM_FUNC_MUL, false);
    var n_len2 = illustration.fAddFunctionOfTwo1DPoints(n_x2, n_y2, SAM_FUNC_ADD, false);
    var n_len  = illustration.fAddFunctionOfTwo1DPoints(n_len2, 0, SAM_FUNC_SQRT, false);

    var d_x = illustration.fAddFunctionOfTwo1DPoints(n_y, n_len, SAM_FUNC_DIV, false);         // normal_y normalized by n_len
    var minus_n_x = illustration.fAddFunctionOfTwo1DPoints( zero, n_x, SAM_FUNC_SUB, false);   // - normal_x
    var d_y = illustration.fAddFunctionOfTwo1DPoints(minus_n_x, n_len, SAM_FUNC_DIV, false);   // -normal_x normalized by n_len

    var n_normalized_x = illustration.fAddFunctionOfTwo1DPoints(n_x, n_len, SAM_FUNC_DIV, false);
    var n_normalized_y = illustration.fAddFunctionOfTwo1DPoints(n_y, n_len, SAM_FUNC_DIV, false);

    // create the infinite line...
    var scale = illustration.fAdd1DPoint(4.25, false);            // need to scale the normalized direction vector by the length of the diagonal of the canvas
    var d_x_scaled = illustration.fAddFunctionOfTwo1DPoints(d_x, scale, SAM_FUNC_MUL, false);
    var d_y_scaled = illustration.fAddFunctionOfTwo1DPoints(d_y, scale, SAM_FUNC_MUL, false);
    // next, create the outer points of the line, which are: S+ D_scaled and S-D_scaled.
    var L1_x = illustration.fAddFunctionOfTwo1DPoints(S_x, d_x_scaled, SAM_FUNC_ADD, false);
    var L1_y = illustration.fAddFunctionOfTwo1DPoints(S_y, d_y_scaled, SAM_FUNC_ADD, false);
    var L2_x = illustration.fAddFunctionOfTwo1DPoints(S_x, d_x_scaled, SAM_FUNC_SUB, false);
    var L2_y = illustration.fAddFunctionOfTwo1DPoints(S_y, d_y_scaled, SAM_FUNC_SUB, false);

    var L1_idx = illustration.fAdd2DPoint(L1_x, L1_y);
    var L2_idx = illustration.fAdd2DPoint(L2_x, L2_y);
    illustration.fAdd2DLine(L1_idx, L2_idx, GRAY_COLOR, 2, false, true, 6.0, 3.0);

    const sign_scale_x = 0.35;
    const sign_scale_y = 0.15;
    var sign_scale_x_idx =   illustration.fAdd1DPoint(sign_scale_x, false);
    var sign_scale_y_idx =   illustration.fAdd1DPoint(sign_scale_y, false);
    var d_x_sign = illustration.fAddFunctionOfTwo1DPoints(d_x, sign_scale_x_idx, SAM_FUNC_MUL, false);
    var d_y_sign = illustration.fAddFunctionOfTwo1DPoints(d_y, sign_scale_x_idx, SAM_FUNC_MUL, false);
    var n_x_sign = illustration.fAddFunctionOfTwo1DPoints(n_normalized_x, sign_scale_y_idx, SAM_FUNC_MUL, false);
    var n_y_sign = illustration.fAddFunctionOfTwo1DPoints(n_normalized_y, sign_scale_y_idx, SAM_FUNC_MUL, false);
    var Sd_x = illustration.fAddFunctionOfTwo1DPoints(S_x, d_x_sign, SAM_FUNC_ADD, false);
    var Sd_y = illustration.fAddFunctionOfTwo1DPoints(S_y, d_y_sign, SAM_FUNC_ADD, false);
    var Plus_x = illustration.fAddFunctionOfTwo1DPoints(Sd_x, n_x_sign, SAM_FUNC_ADD, false);
    var Plus_y = illustration.fAddFunctionOfTwo1DPoints(Sd_y, n_y_sign, SAM_FUNC_ADD, false);
    var Plus_idx = illustration.fAdd2DPoint(Plus_x, Plus_y);
    var Neg_x = illustration.fAddFunctionOfTwo1DPoints(Sd_x, n_x_sign, SAM_FUNC_SUB, false);
    var Neg_y = illustration.fAddFunctionOfTwo1DPoints(Sd_y, n_y_sign, SAM_FUNC_SUB, false);
    var Neg_idx = illustration.fAdd2DPoint(Neg_x, Neg_y);

    illustration.fAdd2DCirclePixelRadius(Plus_idx, 10, 1.0, GREEN_COLOR, BLACK_COLOR, false);
    illustration.fAdd2DCirclePixelRadius(Neg_idx, 10, 1.0, RED_COLOR, BLACK_COLOR, false);

    illustration.fAddBoldText(Plus_idx, Plus_idx, BLACK_COLOR, ["+"], 2, "center", "middle");
    illustration.fAddBoldText(Neg_idx, Neg_idx, BLACK_COLOR, ["-"], 2, "center", "middle");

    // the point that the used tests: n * (P - S)
    var P_x =   illustration.fAdd1DPoint(1.0, true);
    var P_y =   illustration.fAdd1DPoint(0.5, true);
    var P_idx = illustration.fAdd2DPoint(P_x, P_y);

    illustration.fAdd2DCirclePixelRadius(P_idx, 4, 0.0, BLACK_COLOR, LIGHT_GRAY_COLOR, true);
    illustration.fAdd2DLine(S_idx, P_idx, GRAY_COLOR, 2, true, false, 1.0, 0.0);
    // render the normal vector, and the point S: these two define the line...
    illustration.fAdd2DLine(S_idx, N_idx, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DCirclePixelRadius(S_idx, 4.0, 0.0, BLACK_COLOR, HIGHLIGHT_VECTOR_COLOR, true);


    illustration.fAdd2DPixelEquationAtVectorEndPoint(0, N_idx, S_idx, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, S_idx, P_idx, 1.0);
    illustration.fAdd2DEquationNoPopLine(2, S_idx, N_idx, 0.5, 1.0);

    // compute the dot product: n * (P-S)
    var PS = illustration.fSub2DVectors(P_idx, S_idx, false);
    var n_idx = illustration.fAdd2DPoint(n_x, n_y);
    var dot_prod_idx = illustration.fCreate2DDotProduct(n_idx, PS);

    var dy_offset = illustration.fLazyAdd2DPoint(0,-8,false);
    var text_pos_idx = illustration.fLazyAdd2DPoint(-1.45, -0.75, false);
    illustration.fAddPixelEquation(text_pos_idx, text_pos_idx, dy_offset, 3, "right", "bottom");
    illustration.fAddItalicText(text_pos_idx, text_pos_idx, BLACK_COLOR, [" = ", dot_prod_idx], 2, "left", "bottom");
}

//================================================================================
// The PLANE 3D canvas
//================================================================================
function fCH3_InitPlane3DCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("plane3D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.377, -0.3, +0.377, +0.175, false, -1.75, -1.40, 1.75, 1.5, 0.75);
    var camera = new SamCameraObj(canvas,new Vec3(3.0, 5.0, 7.0), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.3, 0.0), 1.0);
    illustration.fSetupCameras([camera]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var S_idx    = illustration.fLazyAdd3DPoint(-1.5, 0.0, 1.5, false);
    var D1_idx   = illustration.fLazyAdd3DPoint(0.0, 0.0, 1.5, false);
    var D1t1_idx = illustration.fLazyAdd3DPoint(1.0, 0.0, 1.5, false);

    var D2_idx   = illustration.fLazyAdd3DPoint(-1.0, 0.0, 0, false);

    var D2t2_idx = illustration.fLazyAdd3DPoint(-0.6666667, 0.0, -1.0, false);
    var P_idx = illustration.fLazyAdd3DPoint(-0.66666667+2.5, 0.0, -1.0, false);

    var p1_idx = illustration.fLazyAdd3DPoint(-2.3, 0.0, -2.3, false);
    var p2_idx = illustration.fLazyAdd3DPoint(+2.3, 0.0, -2.3, false);
    var p3_idx = illustration.fLazyAdd3DPoint(+2.3, 0.0, +2.3, false);
    var p4_idx = illustration.fLazyAdd3DPoint(-2.3, 0.0, +2.3, false);

    illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 2.5, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);

    illustration.fAdd3DLine(S_idx, D1_idx, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd3DLine(S_idx, D2_idx, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd3DLine(D1t1_idx, D1_idx, BLACK_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd3DLine(D2t2_idx, D2_idx, BLACK_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd3DLine(P_idx, D2t2_idx, BLACK_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd3DLine(P_idx, D1t1_idx, BLACK_COLOR, 1, false, true, 6.0, 3.0);

    illustration.fAdd3DCirclePixelRadius(S_idx, 3, 0.0, BLACK_COLOR, HIGHLIGHT_VECTOR_COLOR, true);

    illustration.fAdd3DCirclePixelRadius(P_idx, 3, 0.0, BLACK_COLOR, BLACK_COLOR, true);

    var txt_offset;
    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
  //  txt_offset = illustration.fCreateTextOffsetPoint3D(S_idx, D1_idx, 0.5);
 //   illustration.fAdd3DPixelEquation(txt_offset, S_idx, D1_idx, 0, zero_offset, 2, "wrt_to_text_point", "wrt_to_text_point");

    illustration.fAdd3DEquationNoPopLine(2, S_idx, D1_idx, 0.5, 1.0);
    illustration.fAdd3DEquationNoPopLine(3, D2_idx, S_idx, 0.5, 1.0);


//    txt_offset = illustration.fCreateTextOffsetPoint3D(S_idx, D2_idx, 0.5);
//    illustration.fAdd3DPixelEquation(txt_offset, S_idx, D2_idx, 2, zero_offset, 3, "wrt_to_text_point", "wrt_to_text_point");

    illustration.fAdd3DPixelEquationAtVectorEndPoint(0, P_idx, S_idx, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(1, S_idx, P_idx, 1.0);
}

//================================================================================
// The NON-ORTHONORMAL BASIS canvas
//================================================================================
function fCH3_InitNonOrthonormalBasisCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("non_orthonormal_basis_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.2, -0.2, 1.2, 1.0, false, -0.2, -0.2, 1.2, 1.0, 0.60);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    //illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var p1_idx = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var p2_idx = illustration.fLazyAdd2DPoint(1.0, 0.2, false);
    var p3_idx = illustration.fLazyAdd2DPoint(0.15, 0.45, false);

    var p4_idx = illustration.fLazyAdd2DPoint(-1.0, -0.2, false);
    var p5_idx = illustration.fLazyAdd2DPoint(+2.0, +0.4, false);

    var p6_idx = illustration.fLazyAdd2DPoint(-0.2, -0.6, false);
    var p7_idx = illustration.fLazyAdd2DPoint(+0.6, +1.8, false);

    illustration.fAdd2DLine(p4_idx, p5_idx, GRAY_COLOR,  1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(p6_idx, p7_idx, GRAY_COLOR,  1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(p1_idx, p2_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(p1_idx, p3_idx, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DCirclePixelRadius(p1_idx, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);

    var offset_idxs_00 = illustration.fCreateTextOffsetPoints(p1_idx, p2_idx, 0.8, 0);
    illustration.fAddPixelEquation(offset_idxs_00.mean2D_idx, offset_idxs_00.quad2D_idx, zero_offset, 1, "wrt_to_text_point", "wrt_to_text_point");
    var offset_idxs_01 = illustration.fCreateTextOffsetPoints(p1_idx, p3_idx, 0.8, 1);
    illustration.fAddPixelEquation(offset_idxs_01.mean2D_idx, offset_idxs_01.quad2D_idx, zero_offset, 2, "wrt_to_text_point", "wrt_to_text_point");

    var p10_idx = illustration.fLazyAdd2DPoint(0.5, 0.1, false);
    var p11_idx = illustration.fLazyAdd2DPoint(0.2, 0.6, false);
    var p12_idx = illustration.fLazyAdd2DPoint(0.7, 0.7, false);
    illustration.fAdd2DLine(p10_idx, p12_idx, GRAY_COLOR,  1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(p11_idx, p12_idx, GRAY_COLOR,  1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(p1_idx, p12_idx, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);

    illustration.fAdd2DPixelEquationAtVectorEndPoint(0, p1_idx, p12_idx, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(3, p12_idx, p10_idx, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(4, p12_idx, p11_idx, 1.0);

}

//================================================================================
// The ORTHOGONAL PLANE PROJETION 3D canvas
//================================================================================
function fCH3_InitOrthogonalPlaneProjection3DCanvas(figure_number_string, video_link_string)
{
    const right_angle_size = 0.1;
    var canvas;
    var illustration;
    canvas = document.getElementById("ortho_plane_projection3D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.42, -0.3, +0.42, +0.3, false, -1.75, -1.40, 1.75, 1.5, 1.1);   // coord space etc.
    var camera = new SamCameraObj(canvas,new Vec3(-2.25, 1.0, 4.5), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0);
    illustration.fSetupCameras([camera]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);

    var zero = illustration.fAdd1DPoint(0.0, false);
    var O = illustration.fLazyAdd3DPoint(0.0, 0.0, 0.0, false);
    var N = illustration.fLazyAdd3DPoint(0.0, 1.0, 0.0, false);
    var N_hi = illustration.fLazyAdd3DPoint(0.0, +5.0, 0.0, false);
    var N_lo = illustration.fLazyAdd3DPoint(0.0, -5.0, 0.0, false);

    var px = illustration.fAdd1DPoint(-0.7,true);
    var py = illustration.fAdd1DPoint(+0.7,true);
    var pz = illustration.fAdd1DPoint(0.2,true);
    var P  = illustration.fAdd3DPoint(px, py, pz);
    var P_proj = illustration.fAdd3DPoint(zero, py, zero);


    // draw the plane
    var p1_idx = illustration.fLazyAdd3DPoint(-1.5, 0.0, -1.5, false);
    var p2_idx = illustration.fLazyAdd3DPoint(+1.5, 0.0, -1.5, false);
    var p3_idx = illustration.fLazyAdd3DPoint(+1.5, 0.0, +1.5, false);
    var p4_idx = illustration.fLazyAdd3DPoint(-1.5, 0.0, +1.5, false);

    illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 2.5, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);
    illustration.fAdd3DLine(O, N, BLACK_COLOR, 3, true, false, 6.0 ,3.0);
    illustration.fAdd3DLine(N, N_hi, GRAY_COLOR, 1, false, true, 6.0 ,3.0);

    // create the right angle stuff...
    illustration.fAdd3DLine(O, N_lo, GRAY_COLOR, 1, false, true, 6.0 ,3.0);
    var right_angle = illustration.fCreateRightAngle3DLines(P_proj, O, P, right_angle_size, ANGLE_COLOR, 1);
    illustration.fSetVisibilityBooleans(right_angle.line1, [false, false, true]);
    illustration.fSetVisibilityBooleans(right_angle.line2, [false, false, true]);
    illustration.fSetVisibilityBooleans(right_angle.line3, [false, false, true]);
    illustration.fSetVisibilityBooleans(right_angle.line4, [false, false, true]);

    // create the vector from O to O (for animation), and the vector it self
    var zero_line = illustration.fAdd3DLine(O, O, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 6.0 ,3.0);
    var zero_line_fat = illustration.fAdd3DLine(O, O, HIGHLIGHT_VECTOR_COLOR, 4, true, false, 6.0 ,3.0);
    var P_line    = illustration.fAdd3DLine(O, P, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 6.0 ,3.0);
    illustration.fSetVisibilityBooleans(P_line, [false, false, true]);

    var anim_P = illustration.fAddAnimated3DLine(zero_line, P_line, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_P, [false, true, false]);

    var dashed_ortho_line = illustration.fAdd3DLine(P, P_proj, GRAY_COLOR, 1, false, true, 6.0 ,3.0);
    illustration.fSetVisibilityBooleans(dashed_ortho_line, [false, false, true]);

    var Proj_line    = illustration.fAdd3DLine(O, P_proj, HIGHLIGHT_VECTOR2_COLOR, 4, true, false, 6.0 ,3.0);
    illustration.fSetVisibilityBooleans(Proj_line, [false, false, false, true]);

    var anim_proj_line = illustration.fAddAnimated3DLine(zero_line_fat, Proj_line, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_proj_line, [false, false, true, false]);

    var P_in_plane = illustration.fAdd3DPoint(px, zero, pz);
    var inverted_line = illustration.fAdd3DLine(P, P_in_plane, HIGHLIGHT_VECTOR2_COLOR, 4, true, false, 6.0 ,3.0);
    illustration.fSetVisibilityBooleans(inverted_line, [false, false, false, false, true]);

    var anim_inv_line = illustration.fAddAnimated3DLine(Proj_line, inverted_line, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_inv_line, [false, false, false, true, false]);

    var proj_point = illustration.fAdd3DCirclePixelRadius(P_in_plane, 4, 0.0, BLACK_COLOR, "rgb(200,0,0)", true);
    illustration.fSetVisibilityBooleans(proj_point, [false, false, false, false, true]);

    illustration.fAdd3DCirclePixelRadius(P, 4, 0.0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fAdd3DCirclePixelRadius(O, 3, 0.0, BLACK_COLOR, GRAY_COLOR, true);

    illustration.fAdd3DPixelEquationAtVectorEndPoint(0, O, P, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(1, N, O, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(2, O, N, 1.0);

    var obj = illustration.fAdd3DEquationNoPopLine(3, P, O, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd3DEquationNoPopLine(4, O, P_proj, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);
    obj = illustration.fAdd3DEquationNoPopLine(5, P, P_in_plane, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
    obj = illustration.fAdd3DPixelEquationAtVectorEndPoint(6, P, P_in_plane, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, false, true]);
}


//================================================================================
// The SHADOWS 3D canvas
//================================================================================
function fCH3_InitShadows3DCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("shadows3D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.42, -0.3, +0.42, +0.3, false, -1.75, -1.40, 1.75, 1.5, 1.1);   // coord space etc.
    var camera = new SamCameraObj(canvas,new Vec3(-2.25, 1.0, 4.5), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.75, 0.0), 1.0);
    illustration.fSetupCameras([camera]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);

    // constant
    var zero = illustration.fAdd1DPoint(0.0, false);
    // plane equation
    var S = illustration.fLazyAdd3DPoint(-1.3, 0.0, -1.0, false);
    var N = illustration.fLazyAdd3DPoint(-1.3, 1.0, -1.0, false);

    // light source
    var lx = illustration.fAdd1DPoint(0.0,true);
    var ly = illustration.fAdd1DPoint(2.0,true);
    var lz = illustration.fAdd1DPoint(0.0,true);
    var L  = illustration.fAdd3DPoint(lx, ly, lz);

    // create plane points
    var p1_idx = illustration.fLazyAdd3DPoint(-2.0, 0.0, -2.0, false);
    var p2_idx = illustration.fLazyAdd3DPoint(+2.0, 0.0, -2.0, false);
    var p3_idx = illustration.fLazyAdd3DPoint(+2.0, 0.0, +2.0, false);
    var p4_idx = illustration.fLazyAdd3DPoint(-2.0, 0.0, +2.0, false);

    // create and draw triangle (not using fLazyAdd3DPoint, since I need the ty-coords for intersection computations)
    var t1x = illustration.fAdd1DPoint(-0.5,true);
    var t1y = illustration.fAdd1DPoint(+0.6,true);
    var t1z = illustration.fAdd1DPoint(+0.0,true);
    var T1  = illustration.fAdd3DPoint(t1x, t1y, t1z);
    var t2x = illustration.fAdd1DPoint(+0.5,true);
    var t2y = illustration.fAdd1DPoint(+0.7,true);
    var t2z = illustration.fAdd1DPoint(-0.5,true);
    var T2  = illustration.fAdd3DPoint(t2x, t2y, t2z);
    var t3x = illustration.fAdd1DPoint(+0.25,true);
    var t3y = illustration.fAdd1DPoint(+0.55,true);
    var t3z = illustration.fAdd1DPoint(+0.5,true);
    var T3  = illustration.fAdd3DPoint(t3x, t3y, t3z);

    // compute triangle center, TC
    var T1T2      = illustration.fAdd3DVectors(T1, T2, false);
    var T1T2T3    = illustration.fAdd3DVectors(T1T2, T3, false);
    var one_third = illustration.fAdd1DPoint(0.3333333, false);
    var TC        = illustration.fScalar3DMult(T1T2T3, one_third, false);

    // since we use plane equation y=0, the solution is very simple: t = -ly / ( t1y-Ly )
    var minus_ly =   illustration.fAddFunctionOfTwo1DPoints(zero, ly, SAM_FUNC_SUB, false);
    var t1y_ly   =   illustration.fAddFunctionOfTwo1DPoints(t1y,  ly, SAM_FUNC_SUB, false);
    var t2y_ly   =   illustration.fAddFunctionOfTwo1DPoints(t2y,  ly, SAM_FUNC_SUB, false);
    var t3y_ly   =   illustration.fAddFunctionOfTwo1DPoints(t3y,  ly, SAM_FUNC_SUB, false);

    var solution_t1 = illustration.fAddFunctionOfTwo1DPoints(minus_ly, t1y_ly, SAM_FUNC_DIV, false);
    var solution_t2 = illustration.fAddFunctionOfTwo1DPoints(minus_ly, t2y_ly, SAM_FUNC_DIV, false);
    var solution_t3 = illustration.fAddFunctionOfTwo1DPoints(minus_ly, t3y_ly, SAM_FUNC_DIV, false);

    // prepare for computing the points of intersections...
    var t1x_lx   =   illustration.fAddFunctionOfTwo1DPoints(t1x,  lx, SAM_FUNC_SUB, false);
    var t2x_lx   =   illustration.fAddFunctionOfTwo1DPoints(t2x,  lx, SAM_FUNC_SUB, false);
    var t3x_lx   =   illustration.fAddFunctionOfTwo1DPoints(t3x,  lx, SAM_FUNC_SUB, false);

    var t1z_lz   =   illustration.fAddFunctionOfTwo1DPoints(t1z,  lz, SAM_FUNC_SUB, false);
    var t2z_lz   =   illustration.fAddFunctionOfTwo1DPoints(t2z,  lz, SAM_FUNC_SUB, false);
    var t3z_lz   =   illustration.fAddFunctionOfTwo1DPoints(t3z,  lz, SAM_FUNC_SUB, false);

    var t1d1x = illustration.fAddFunctionOfTwo1DPoints(solution_t1,  t1x_lx, SAM_FUNC_MUL, false);
    var t1d1y = illustration.fAddFunctionOfTwo1DPoints(solution_t1,  t1y_ly, SAM_FUNC_MUL, false);
    var t1d1z = illustration.fAddFunctionOfTwo1DPoints(solution_t1,  t1z_lz, SAM_FUNC_MUL, false);

    var t2d2x = illustration.fAddFunctionOfTwo1DPoints(solution_t2,  t2x_lx, SAM_FUNC_MUL, false);
    var t2d2y = illustration.fAddFunctionOfTwo1DPoints(solution_t2,  t2y_ly, SAM_FUNC_MUL, false);
    var t2d2z = illustration.fAddFunctionOfTwo1DPoints(solution_t2,  t2z_lz, SAM_FUNC_MUL, false);

    var t3d3x = illustration.fAddFunctionOfTwo1DPoints(solution_t3,  t3x_lx, SAM_FUNC_MUL, false);
    var t3d3y = illustration.fAddFunctionOfTwo1DPoints(solution_t3,  t3y_ly, SAM_FUNC_MUL, false);
    var t3d3z = illustration.fAddFunctionOfTwo1DPoints(solution_t3,  t3z_lz, SAM_FUNC_MUL, false);

    // compute the intersection points
    var r1x = illustration.fAddFunctionOfTwo1DPoints(t1d1x, lx, SAM_FUNC_ADD, false);
    var r1y = illustration.fAddFunctionOfTwo1DPoints(t1d1y, ly, SAM_FUNC_ADD, false);
    var r1z = illustration.fAddFunctionOfTwo1DPoints(t1d1z, lz, SAM_FUNC_ADD, false);

    var r2x = illustration.fAddFunctionOfTwo1DPoints(t2d2x, lx, SAM_FUNC_ADD, false);
    var r2y = illustration.fAddFunctionOfTwo1DPoints(t2d2y, ly, SAM_FUNC_ADD, false);
    var r2z = illustration.fAddFunctionOfTwo1DPoints(t2d2z, lz, SAM_FUNC_ADD, false);

    var r3x = illustration.fAddFunctionOfTwo1DPoints(t3d3x, lx, SAM_FUNC_ADD, false);
    var r3y = illustration.fAddFunctionOfTwo1DPoints(t3d3y, ly, SAM_FUNC_ADD, false);
    var r3z = illustration.fAddFunctionOfTwo1DPoints(t3d3z, lz, SAM_FUNC_ADD, false);
    var R1  = illustration.fAdd3DPoint(r1x, r1y, r1z);
    var R2  = illustration.fAdd3DPoint(r2x, r2y, r2z);
    var R3  = illustration.fAdd3DPoint(r3x, r3y, r3z);

    //================================ DRAW STUFF ==========================

    // draw the plane
    illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 2.5, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);

    // draw the normal
    illustration.fAdd3DCirclePixelRadius(S, 4, 0.0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fAdd3DLine(S, N, BLACK_COLOR, 3, true, false, 6.0 ,3.0);

    // create ray directions with animation (so create zero vectors as well)
    var zero_line = illustration.fAdd3DLine(L, L, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 6.0 ,3.0);
    var R1l = illustration.fAdd3DLine(L, T1, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 6.0 ,3.0);
    var R2l = illustration.fAdd3DLine(L, T2, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 6.0 ,3.0);
    var R3l = illustration.fAdd3DLine(L, T3, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 6.0 ,3.0);
    illustration.fSetVisibilityBooleans(R1l, [false, false, true]);
    illustration.fSetVisibilityBooleans(R2l, [false, false, true]);
    illustration.fSetVisibilityBooleans(R3l, [false, false, true]);
    var anim_R1 = illustration.fAddAnimated3DLine(zero_line, R1l, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_R1, [false, true, false]);
    var anim_R2 = illustration.fAddAnimated3DLine(zero_line, R2l, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_R2, [false, true, false]);
    var anim_R3 = illustration.fAddAnimated3DLine(zero_line, R3l, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_R3, [false, true, false]);

    illustration.fAdd3DCirclePixelRadius(L, 4.5, 1.0, BLACK_COLOR, "rgb(255,255,100)", true);

    // draw the intersection points...
    var R1_c = illustration.fAdd3DCirclePixelRadius(R1, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    var R2_c = illustration.fAdd3DCirclePixelRadius(R2, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    var R3_c = illustration.fAdd3DCirclePixelRadius(R3, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fSetVisibilityBooleans(R1_c, [false, false, true]);
    illustration.fSetVisibilityBooleans(R2_c, [false, false, true]);
    illustration.fSetVisibilityBooleans(R3_c, [false, false, true]);

    // create animated dashed lines from the triangle vertices down to the intersection points...
    var zero_dashed_line1 = illustration.fAdd3DLine(T1, T1, GRAY_COLOR, 1, false, true, 6.0 ,3.0);
    var zero_dashed_line2 = illustration.fAdd3DLine(T2, T2, GRAY_COLOR, 1, false, true, 6.0 ,3.0);
    var zero_dashed_line3 = illustration.fAdd3DLine(T3, T3, GRAY_COLOR, 1, false, true, 6.0 ,3.0);
    var dashed_line1 = illustration.fAdd3DLine(T1, R1, GRAY_COLOR, 1, false, true, 6.0 ,3.0);
    var dashed_line2 = illustration.fAdd3DLine(T2, R2, GRAY_COLOR, 1, false, true, 6.0 ,3.0);
    var dashed_line3 = illustration.fAdd3DLine(T3, R3, GRAY_COLOR, 1, false, true, 6.0 ,3.0);
    illustration.fSetVisibilityBooleans(dashed_line1, [false, false, false, true]);
    illustration.fSetVisibilityBooleans(dashed_line2, [false, false, false, true]);
    illustration.fSetVisibilityBooleans(dashed_line3, [false, false, false, true]);

    var dashed_anim1 = illustration.fAddAnimated3DLine(zero_dashed_line1, dashed_line1, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(dashed_anim1, [false, false, true, false]);
    var dashed_anim2 = illustration.fAddAnimated3DLine(zero_dashed_line2, dashed_line2, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(dashed_anim2, [false, false, true, false]);
    var dashed_anim3 = illustration.fAddAnimated3DLine(zero_dashed_line3, dashed_line3, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(dashed_anim3, [false, false, true, false]);

    // draw triangle
    illustration.fAdd3DPolygon([T1, T2, T3], 1, BLACK_COLOR, "rgba(255,200,100,0.8)", true);

    // draw shadow triangle
    var shadow = illustration.fAdd3DPolygon([R1, R2, R3], 0, BLACK_COLOR, "rgba(100,100,100,0.5)", true);
    illustration.fSetVisibilityBooleans(shadow, [false, false, false, true]);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var dx_offset = illustration.fLazyAdd2DPoint(10,0,false);
    var txt_offset, obj;
    illustration.fAdd3DPixelEquationAtVectorEndPoint(4, N, S, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(5, S, N, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(1, TC, T1, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(2, TC, T2, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(3, TC, T3, 1.0);
    illustration.fAdd3DCirclePixelRadius(T1,3,0,BLACK_COLOR, GRAY_COLOR, true);
    illustration.fAdd3DCirclePixelRadius(T2,3,0,BLACK_COLOR, GRAY_COLOR, true);
    illustration.fAdd3DCirclePixelRadius(T3,3,0,BLACK_COLOR, GRAY_COLOR, true);

    obj= illustration.fAdd3DEquationNoPopLine(6, L, T1, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj= illustration.fAdd3DEquationNoPopLine(7, L, T2, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj= illustration.fAdd3DEquationNoPopLine(8, L, T3, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);

    illustration.fAdd3DPixelEquationAtVectorEndPoint(0, TC, L, 1.0);
}

//================================================================================
// The RAY TRACING EXAMPLE canvas
//================================================================================

function fCH3_InitRayTracingExampleCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("raytracing_example_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.1, -0.7, +3.6, +0.7, false, -1.75, -1.20, 1.75, 1.5, 0.60);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetVideoLink(video_link_string);

    var sx = 0.25, sy = 0.0;
    var dx = 0.5, dy = 0.05;
    var c1x = 2.5, c1y = 0.3, r1 = 0.22;
    var c2x = 1.5, c2y = -0.08, r2 = 0.25;
    var c3x = 2.1, c3y = -0.2, r3 = 0.2;
    var S      = illustration.fLazyAdd2DPoint(sx, sy);
    var D      = illustration.fLazyAdd2DPoint(sx+dx, sy+dy);
    var C1     = illustration.fLazyAdd2DPoint(c1x, c1y);
    var C2     = illustration.fLazyAdd2DPoint(c2x, c2y);
    var C3     = illustration.fLazyAdd2DPoint(c3x, c3y);
    var Eback  = illustration.fLazyAdd2DPoint(sx-10*dx, sy-10*dy);
    var Efront = illustration.fLazyAdd2DPoint(sx+10*dx, sy+10*dy);
    illustration.fAdd2DLine(S, D, HIGHLIGHT_VECTOR_COLOR,  2, true, false, 6.0, 3.0);
    illustration.fAdd2DCirclePixelRadius(S, 4.0, 0.0, BLACK_COLOR, HIGHLIGHT_VECTOR_COLOR, true);

    illustration.fAdd2DCircle(C1, r1, 2.0, BLACK_COLOR, "rgb(200,255,200)", true);
    //illustration.fAdd2DCircle(C1, r1, 2.0, BLACK_COLOR, BLACK_COLOR, false);
    illustration.fAdd2DCirclePixelRadius(C1, 4.0, 0.0, BLACK_COLOR, GRAY_COLOR, true);

    illustration.fAdd2DCircle(C2, r2, 2.0, BLACK_COLOR, "rgb(255,255,150)", true);
    //illustration.fAdd2DCircle(C2, r2, BLACK_COLOR, 2, false);
    illustration.fAdd2DCirclePixelRadius(C2, 4.0, 0.0, BLACK_COLOR, GRAY_COLOR, true);

    illustration.fAdd2DCircle(C3, r3, 2.0, BLACK_COLOR, "rgb(200,255,255)", true);
    //illustration.fAdd2DCircle(C3, r3, BLACK_COLOR, 2, false);
    illustration.fAdd2DCirclePixelRadius(C3, 4.0, 0.0, BLACK_COLOR, GRAY_COLOR, true);

    illustration.fAdd2DLine(D, Efront, GRAY_COLOR,  1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(S, Eback, GRAY_COLOR,  1, false, true, 6.0, 3.0);

    var isect;
    isect  = fCh3_StaticCircleRayIntersect(sx,sy,dx,dy,c1x,c1y,r1);
    var P1 = illustration.fLazyAdd2DPoint(isect.p1x, isect.p1y);
    var P2 = illustration.fLazyAdd2DPoint(isect.p2x, isect.p2y);
    isect  = fCh3_StaticCircleRayIntersect(sx,sy,dx,dy,c2x,c2y,r2);
    var Q1 = illustration.fLazyAdd2DPoint(isect.p1x, isect.p1y);
    var Q2 = illustration.fLazyAdd2DPoint(isect.p2x, isect.p2y);

    illustration.fAdd2DCirclePixelRadius(P1, 4.0, 0.0, BLACK_COLOR, "rgb(200,0,0)", true);
    illustration.fAdd2DCirclePixelRadius(P2, 4.0, 0.0, BLACK_COLOR, "rgb(200,0,0)", true);
    illustration.fAdd2DCirclePixelRadius(Q1, 4.0, 0.0, BLACK_COLOR, "rgb(200,0,0)", true);
    illustration.fAdd2DCirclePixelRadius(Q2, 4.0, 0.0, BLACK_COLOR, "rgb(200,0,0)", true);

    // the image plane
    var I1 = illustration.fLazyAdd2DPoint(1.0, -0.4);
    var I2 = illustration.fLazyAdd2DPoint(1.0, +0.5);
    illustration.fAdd2DLine(I1, I2, GRAY_COLOR,  2, false, false, 6.0, 3.0);
    illustration.fAddText(I1, I1, BLACK_COLOR, ["成像平面"], 0, "center", "top");

    var pixy1 = 0.115;
    var pixy2 = 0.035;
    var width = 0.02;
    var pix1 = illustration.fLazyAdd2DPoint(1.0-width, pixy1);
    var pix2 = illustration.fLazyAdd2DPoint(1.0-width, pixy2);
    var pix3 = illustration.fLazyAdd2DPoint(1.0+width, pixy2);
    var pix4 = illustration.fLazyAdd2DPoint(1.0+width, pixy1);
    illustration.fAdd2DPolygon([pix1,pix2,pix3,pix4], 1.0, BLACK_COLOR, "rgb(255,255,150)", true);

    pix1 = illustration.fLazyAdd2DPoint(1.0-width, pixy1 + (pixy1-pixy2));
    pix2 = illustration.fLazyAdd2DPoint(1.0-width, pixy2 + (pixy1-pixy2));
    pix3 = illustration.fLazyAdd2DPoint(1.0+width, pixy2 + (pixy1-pixy2));
    pix4 = illustration.fLazyAdd2DPoint(1.0+width, pixy1 + (pixy1-pixy2));
    illustration.fAdd2DPolygon([pix1,pix2,pix3,pix4], 1.0, BLACK_COLOR, "rgb(200,255,200)", true);


    pix1 = illustration.fLazyAdd2DPoint(1.0-width, pixy1 - (pixy1-pixy2));
    pix2 = illustration.fLazyAdd2DPoint(1.0-width, pixy2 - (pixy1-pixy2));
    pix3 = illustration.fLazyAdd2DPoint(1.0+width, pixy2 - (pixy1-pixy2));
    pix4 = illustration.fLazyAdd2DPoint(1.0+width, pixy1 - (pixy1-pixy2));
    illustration.fAdd2DPolygon([pix1,pix2,pix3,pix4], 1.0, BLACK_COLOR, "rgb(255,255,150)", true);
}
// a small helper function for the above init function: fCH3_InitRayTracingExampleCanvas()
function fCh3_StaticCircleRayIntersect(sx, sy, dx, dy, cx, cy, r)
{
    // formula according to our book, Example: Ray-Sphere Intersection
    var a = dx*dx + dy*dy;
    var s_c_x = sx - cx;
    var s_c_y = sy - cy;
    var b = dx*s_c_x + dy*s_c_y;
    var c = s_c_x*s_c_x + s_c_y*s_c_y - r*r;
    var sqrtb2_ac = Math.sqrt(b*b - a*c);
    var t1 = (-b-sqrtb2_ac) / a;
    var t2 = (-b+sqrtb2_ac) / a;
    var p1x = sx + dx * t1;
    var p1y = sy + dy * t1;
    var p2x = sx + dx * t2;
    var p2y = sy + dy * t2;
    return {p1x:p1x, p1y:p1y, p2x:p2x, p2y:p2y};
}



//================================================================================
// The RAY/CIRCLE INTERSECTION canvas
//================================================================================
function fCH3_InitRayCircleIntersectionCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("ray_circle_intersection_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, 0.0, -1.0, +4.0, +1.0, false, -1.75, -1.20, 1.75, 1.5, 0.9);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.5;
    illustration.mSquareSize = 0.25;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var circle_radius  = 0.75;
    var circle_radius2 = circle_radius * circle_radius;

    var zero  =   illustration.fAdd1DPoint(0.0, false);             // some constants...
    var one   =   illustration.fAdd1DPoint(1.0, false);
    var ten   =   illustration.fAdd1DPoint(10.0, false);
    var delta =   illustration.fAdd1DPoint(0.1, false);
    var delta2=   illustration.fAdd1DPoint(0.05, false);
    var r2    =   illustration.fAdd1DPoint(circle_radius2, false);
    var S_x   =   illustration.fAdd1DPoint(0.25, false);             // Capital letters are POINTS
    var S_y   =   illustration.fAdd1DPoint(0.0, false);
    var S_idx = illustration.fAdd2DPoint(S_x, S_y);
    var d_x   =   illustration.fAdd1DPoint(1.0, true);              // small letters are vectors, or scalars
    var d_y   =   illustration.fAdd1DPoint(0.25, true);
    var D_x   =   illustration.fAddFunctionOfTwo1DPoints(S_x, d_x, SAM_FUNC_ADD, true);
    var D_y   =   illustration.fAddFunctionOfTwo1DPoints(S_y, d_y, SAM_FUNC_ADD, true);
    var D_idx = illustration.fAdd2DPoint(D_x, D_y);

    var factor       =   illustration.fAdd1DPoint(5.0, false);
    var d_normalized = illustration.fCreateNormalized2DVectorIdx(d_x, d_y);
    // create dashed long ray vector
    var d_long_x =   illustration.fAddFunctionOfTwo1DPoints(d_normalized.x_idx, factor, SAM_FUNC_MUL, false);
    var d_long_y =   illustration.fAddFunctionOfTwo1DPoints(d_normalized.y_idx, factor, SAM_FUNC_MUL, false);
    var E_x =   illustration.fAddFunctionOfTwo1DPoints(S_x, d_long_x, SAM_FUNC_ADD, false);
    var E_y =   illustration.fAddFunctionOfTwo1DPoints(S_y, d_long_y, SAM_FUNC_ADD, false);
    var E_idx = illustration.fAdd2DPoint(E_x, E_y);
    var E_back_x =   illustration.fAddFunctionOfTwo1DPoints(S_x, d_long_x, SAM_FUNC_SUB, false);
    var E_back_y =   illustration.fAddFunctionOfTwo1DPoints(S_y, d_long_y, SAM_FUNC_SUB, false);
    var E_back_idx = illustration.fAdd2DPoint(E_back_x, E_back_y);

    var C_x =   illustration.fAdd1DPoint(2.75, true);        // center of circle
    var C_y =   illustration.fAdd1DPoint(0.0, true);
    var C_idx = illustration.fAdd2DPoint(C_x, C_y);

    // compute ray/circle intersection using example in chapter 3... (in the Followup section on Ray Tracing)
    var S_C_x     = illustration.fAddFunctionOfTwo1DPoints(S_x, C_x, SAM_FUNC_SUB, false);     // S-C
    var S_C_y     = illustration.fAddFunctionOfTwo1DPoints(S_y, C_y, SAM_FUNC_SUB, false);
    var b         = illustration.fCreate2DDotProductIdx(d_normalized.x_idx, d_normalized.y_idx, S_C_x, S_C_y);     // dot(d_normalized, S-C)
    var c1        = illustration.fCreate2DDotProductIdx(S_C_x, S_C_y, S_C_x, S_C_y);                               // dot(S-C, S-C)
    var c         = illustration.fAddFunctionOfTwo1DPoints(c1, r2, SAM_FUNC_SUB, false);                        // dot(S-C, S-C) - r*r
    var b2        = illustration.fAddFunctionOfTwo1DPoints(b, b, SAM_FUNC_MUL, false);                          // b*b
    var b2_c      = illustration.fAddFunctionOfTwo1DPoints(b2, c, SAM_FUNC_SUB, false);                         // b*b - c (expression under the sqrt)
    var minus_b   = illustration.fAddFunctionOfTwo1DPoints(zero, b, SAM_FUNC_SUB, false);                       // -b
    var sqrt_b2_c = illustration.fAddFunctionOfTwo1DPoints(b2_c, b2_c, SAM_FUNC_SQRT, false);                   // sqrt(b*b - c)

    var has_solution    = illustration.fAddFunctionOfTwo1DPoints(b2_c, b2_c, SAM_FUNC_BOOLEAN_IS_POSITIVE, false); // 0.0 if imaginary sqrt, else 1.0
    var has_no_solution = illustration.fAddFunctionOfTwo1DPoints(one, has_solution, SAM_FUNC_SUB, false);          // !has_solution (bool invert)

    var t1 = illustration.fAddFunctionOfTwo1DPoints(minus_b, sqrt_b2_c, SAM_FUNC_SUB, false);       // t1 = -b - sqrt(b*b-c);
    var t2 = illustration.fAddFunctionOfTwo1DPoints(minus_b, sqrt_b2_c, SAM_FUNC_ADD, false);       // t2 = -b + sqrt(b*b-c);
    var t1_bool = illustration.fAddFunctionOfTwo1DPoints(t1, has_solution, SAM_FUNC_MUL, false);    // t1 if it exists, otherwise 0
    var t2_bool = illustration.fAddFunctionOfTwo1DPoints(t2, has_solution, SAM_FUNC_MUL, false);    // t2 if it exists, otherwise 0

    var ten_has_no_solution = illustration.fAddFunctionOfTwo1DPoints(ten, has_no_solution, SAM_FUNC_MUL, false);

    // if there is NO solution, then add 10.0 to S_x, because that will make P1 and P2 invisible on screen!
    var S_xx = illustration.fAddFunctionOfTwo1DPoints(S_x, ten_has_no_solution, SAM_FUNC_ADD, false);

    // scale normalized direction by t1 and t2
    var t1_dx = illustration.fAddFunctionOfTwo1DPoints(t1_bool, d_normalized.x_idx, SAM_FUNC_MUL, false); // d_x * t1
    var t1_dy = illustration.fAddFunctionOfTwo1DPoints(t1_bool, d_normalized.y_idx, SAM_FUNC_MUL, false); // d_y * t1
    var t2_dx = illustration.fAddFunctionOfTwo1DPoints(t2_bool, d_normalized.x_idx, SAM_FUNC_MUL, false); // d_x * t2
    var t2_dy = illustration.fAddFunctionOfTwo1DPoints(t2_bool, d_normalized.y_idx, SAM_FUNC_MUL, false); // d_y * t2

    // create first intersection point P1 (and a point for its text)
    var P1_x        = illustration.fAddFunctionOfTwo1DPoints(S_xx, t1_dx, SAM_FUNC_ADD, false);
    var P1_y        = illustration.fAddFunctionOfTwo1DPoints(S_y, t1_dy, SAM_FUNC_ADD, false);
    var P1_idx      = illustration.fAdd2DPoint(P1_x, P1_y);
    var P1_delta_x  = illustration.fAddFunctionOfTwo1DPoints(P1_x, delta, SAM_FUNC_SUB, false);
    illustration.fAdd2DPoint(P1_delta_x, P1_y);

    // create second intersection point P2 (and a point for its text)
    var P2_x = illustration.fAddFunctionOfTwo1DPoints(S_xx, t2_dx, SAM_FUNC_ADD, false);
    var P2_y = illustration.fAddFunctionOfTwo1DPoints(S_y, t2_dy, SAM_FUNC_ADD, false);
    var P2_idx = illustration.fAdd2DPoint(P2_x, P2_y);
    var P2_delta_x  = illustration.fAddFunctionOfTwo1DPoints(P2_x, delta, SAM_FUNC_ADD, false);
    illustration.fAdd2DPoint(P2_delta_x, P2_y);

    illustration.fAdd2DLine(S_idx, D_idx, HIGHLIGHT_VECTOR_COLOR,  2, true, false, 6.0, 3.0);
    illustration.fAdd2DLine(D_idx, E_idx, GRAY_COLOR,  1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(S_idx, E_back_idx, GRAY_COLOR,  1, false, true, 6.0, 3.0);
    illustration.fAdd2DCirclePixelRadius(S_idx, 4.0, 0.0, BLACK_COLOR, HIGHLIGHT_VECTOR_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(C_idx, 4.0, 0.0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fAdd2DCircle(C_idx, circle_radius, 2.0, BLACK_COLOR, BLACK_COLOR, false);

    illustration.fAdd2DCirclePixelRadius(P1_idx, 6.0, 0.0, BLACK_COLOR, "rgb(255,0,0)", true);
    illustration.fAdd2DCirclePixelRadius(P2_idx, 6.0, 0.0, BLACK_COLOR, "rgb(0,255,0)", true);

    illustration.fAdd2DPixelEquationAtVectorEndPoint(2, C_idx, P1_idx, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(3, C_idx, P2_idx, 1.0);
    illustration.fAdd2DEquationNoPopLine(0, S_idx, D_idx, 0.0, 1.0);
    illustration.fAdd2DEquationNoPopLine(1, S_idx, D_idx, 0.5, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(4, S_idx, C_idx, 1.0);
}

//================================================================================
// The REFLECTION 3D canvas
//================================================================================
function fCH3_InitReflection3DCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    var idx;
    canvas = document.getElementById("reflection3D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.42, -0.3, +0.42, +0.3, false, -1.75, -1.40, 1.75, 1.5, 1.1);
    var camera = new SamCameraObj(canvas,new Vec3(-2.25, 1.0, 4.5), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0);
    illustration.fSetupCameras([camera]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero = illustration.fAdd1DPoint(0.0, false);
    var O_idx = illustration.fLazyAdd3DPoint(0.0, 0.0, 0.0, false);
    var X_idx = illustration.fLazyAdd3DPoint(1.0, 0.0, 0.0, false);
    var Y_idx = illustration.fLazyAdd3DPoint(0.0, 1.0, 0.0, false);
    var mX_idx = illustration.fLazyAdd3DPoint(-1.0, 0.0, 0.0, false);
    var mY_idx = illustration.fLazyAdd3DPoint(0.0, -5.0, 0.0, false);

    // create incident vector
    var ix = illustration.fAdd1DPoint(-Math.cos(Math.PI/3), false);
    var iy = illustration.fAdd1DPoint(+Math.sin(Math.PI/3), false);
    var I = illustration.fAdd3DPoint(ix, iy, zero);
    var long_ix = illustration.fAdd1DPoint(-3*Math.cos(Math.PI/3), false);
    var long_iy = illustration.fAdd1DPoint(+3*Math.sin(Math.PI/3), false);
    var LI = illustration.fAdd3DPoint(long_ix, long_iy, zero);

    var rix = illustration.fAdd1DPoint(+Math.cos(Math.PI/3), false);
    var riy = illustration.fAdd1DPoint(-Math.sin(Math.PI/3), false);
    var RI = illustration.fAdd3DPoint(rix, riy, zero);

    var projy     = illustration.fAdd1DPoint(-Math.sin(Math.PI/3), false);
    var PROJ      = illustration.fAdd3DPoint(zero, projy, zero);
    var PROJ_INV  = illustration.fAdd3DPoint(rix, zero, zero);

    var REFL      = illustration.fAdd3DPoint(rix, iy, zero);

    var obj, txt_offset;
    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);

    // some points for the right angle square
    var square_len = 0.12;
    var S1 = illustration.fLazyAdd3DPoint(0, -Math.sin(Math.PI/3) + square_len, 0.0, false);
    var S2 = illustration.fLazyAdd3DPoint(square_len, -Math.sin(Math.PI/3) + square_len, 0.0, false);
    var S3 = illustration.fLazyAdd3DPoint(square_len, -Math.sin(Math.PI/3), 0.0, false);

    var p1_idx = illustration.fLazyAdd3DPoint(-1.5, 0.0, -1.5, false);
    var p2_idx = illustration.fLazyAdd3DPoint(+1.5, 0.0, -1.5, false);
    var p3_idx = illustration.fLazyAdd3DPoint(+1.5, 0.0, +1.5, false);
    var p4_idx = illustration.fLazyAdd3DPoint(-1.5, 0.0, +1.5, false);


    // the square of the right angle
    idx = illustration.fAdd3DLine(S1, S2, ANGLE_COLOR, 1, false, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(idx, [false, false, false, false,true]);
    idx = illustration.fAdd3DLine(S2, S3, ANGLE_COLOR, 1, false, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(idx, [false, false, false, false,true]);

    // the dashed line under the normal needs to be drawn before the semi-transparent plane...
    idx = illustration.fAdd3DLine(O_idx, mY_idx, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(idx, [false, true]);
    var RI_idx = illustration.fAdd3DLine(O_idx, RI, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(RI_idx, [false, false, false, false, true]);
    var PROJ_LINE_idx = illustration.fAdd3DLine(O_idx, PROJ, HIGHLIGHT_VECTOR3_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(PROJ_LINE_idx, [false, false, false, false,true]);
    idx = illustration.fAdd3DLine(RI, PROJ, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(idx, [false, false, false, false,true]);

    // draw the yellow arrows that show the real deal...

    // draw the "upside down" version of the projected I onto N
    var PROJ_INV_line = illustration.fAdd3DLine(RI, PROJ_INV, HIGHLIGHT_VECTOR3_COLOR, 2, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(PROJ_INV_line, [false, false, false, false, false, false,true]);

    var y1_idx = illustration.fAdd3DLine(O_idx, RI, "rgb(255,150,0)", 4, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(y1_idx, [false, false, false, false, false, false, false, false, true]);
    var y2_idx = illustration.fAdd3DLine(RI, PROJ_INV, "rgb(255,150,0)", 4, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(y2_idx, [false, false, false, false, false, false, false, false, true]);

    // draw the plane
    illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 2.5, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);
    illustration.fAdd3DCirclePixelRadius(O_idx, 6, 0.0, BLACK_COLOR, GRAY_COLOR, true);

    // the incident vector
    var I_idx = illustration.fAdd3DLine(I, O_idx, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd3DLine(I, LI, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    // the normal
    idx = illustration.fAdd3DLine(O_idx, Y_idx, BLACK_COLOR, 3, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(idx, [false, true]);

    var UP_line = illustration.fAdd3DLine(PROJ_INV, REFL, HIGHLIGHT_VECTOR3_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(UP_line, [false, false, false, false, false, false, false, true]);

    var REFL_line = illustration.fAdd3DLine(O_idx, REFL, "rgb(200,0,0)", 3, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(REFL_line, [false, false, false, false, false, false, false, true]);

    // add the hemi-circle...
    idx = illustration.fAdd3DCircle(O_idx, X_idx, Y_idx, 1.0, 0, Math.PI, BLACK_COLOR, 1.0, false, 40);
    illustration.fSetVisibilityBooleans(idx, [false, false, true]);
    idx = illustration.fAdd3DLine(mX_idx, X_idx, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(idx, [false, false, true]);

    var anim_I = illustration.fAddAnimated3DLine(I_idx, RI_idx, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_I, [false, false, false, true, false]);

    var anim_PI = illustration.fAddAnimated3DLine(PROJ_LINE_idx, PROJ_INV_line, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_PI, [false, false, false, false, false, true, false]);

    var anim_PI_UP = illustration.fAddAnimated3DLine(PROJ_INV_line, UP_line, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_PI_UP, [false, false, false, false, false, false, true, false]);

    var y3_idx = illustration.fAdd3DLine(PROJ_INV, REFL, "rgb(255,150,0)", 4, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(y3_idx, [false, false, false, false, false, false, false, false, true]);


    illustration.fAdd3DEquationNoPopLine(0, I, O_idx, 0.5, 1.0);
    obj = illustration.fAdd3DEquationNoPopLine(1, O_idx, Y_idx, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);


//    txt_offset = illustration.fCreateTextOffsetPoint3D(O_idx, RI, 0.5);             // i (under the plane)
//    obj = illustration.fAdd3DPixelEquation(txt_offset, O_idx, RI, 2, zero_offset, 2, "wrt_to_text_point", "wrt_to_text_point");
    obj = illustration.fAdd3DEquationNoPopLine(2, O_idx, RI, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);

//    txt_offset = illustration.fCreateTextOffsetPoint3D(O_idx, PROJ, 0.5);           // Proj_n (i) (under the plane)
//    obj = illustration.fAdd3DPixelEquation(txt_offset, O_idx, PROJ, 0, zero_offset, 3, "wrt_to_text_point", "wrt_to_text_point");
    obj = illustration.fAdd3DEquationNoPopLine(3, O_idx, PROJ, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, false, true]);


//    txt_offset = illustration.fCreateTextOffsetPoint3D(RI, PROJ_INV, 0.5);           // -Proj_n (i) (under the plane)
//    obj = illustration.fAdd3DPixelEquation(txt_offset, RI, PROJ_INV, 0, zero_offset, 4, "wrt_to_text_point", "wrt_to_text_point");
    obj = illustration.fAdd3DEquationNoPopLine(4, RI, PROJ_INV, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, false, false, true]);

//    txt_offset = illustration.fCreateTextOffsetPoint3D(PROJ_INV, REFL, 0.5);           // -Proj_n (i) (above the plane)
//   obj = illustration.fAdd3DPixelEquation(txt_offset, PROJ_INV, REFL, 0, zero_offset, 5, "wrt_to_text_point", "wrt_to_text_point");
    obj = illustration.fAdd3DEquationNoPopLine(5, PROJ_INV, REFL, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, false, false, false, true]);


//    txt_offset = illustration.fCreateTextOffsetPoint3D(O_idx, REFL, 0.5);           // r
//    obj = illustration.fAdd3DPixelEquation(txt_offset, O_idx, REFL, 0, zero_offset, 6, "wrt_to_text_point", "wrt_to_text_point");
    obj = illustration.fAdd3DEquationNoPopLine(6, O_idx, REFL, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, false, false, false, false, true]);
}
