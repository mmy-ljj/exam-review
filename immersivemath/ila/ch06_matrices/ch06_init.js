///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2013 Jacob Ström and Tomas Akenine-Möller
///////////////////////////////////////////////////////////////////////////////////////////////
// init functions for this chapter...

function fCH6_InitMatrixVisualization(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("matrix_visualization_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.45, -0.3, +0.45, +0.3, false, -1.75, -1.40, 1.75, 1.5, 1.0);

    var camera2 = new SamCameraObj(canvas,new Vec3(2.5, 2.0, 6.0), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0);
    illustration.fSetupCameras([
        new SamCameraObj(canvas,new Vec3(0.0, 0.0, 7.0), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0),
        camera2
    ]);
    camera2.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var obj;
    var dx_offset = illustration.fLazyAdd2DPoint(-5,0,false);
    var dx2_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var origin = illustration.fLazyAdd3DPoint(0,0,0, false);
    var minusX = illustration.fLazyAdd3DPoint(-2,0,0, false);
    var plusX  = illustration.fLazyAdd3DPoint(+2,0,0, false);
    var minusY = illustration.fLazyAdd3DPoint(0, -1.75,0, false);
    var plusY  = illustration.fLazyAdd3DPoint(0, +1.75,0, false);

    var axis_x = illustration.fLazyAdd3DPoint(1,0,0,false);
    var axis_y = illustration.fLazyAdd3DPoint(0,1,0,false);
    var axis_z = illustration.fLazyAdd3DPoint(0,0,1,false);

    var a1  = illustration.fLazyAdd3DPoint(1.0, 0.5,0, true);
    var a1_coords = illustration.fGet1DIndicesFrom3DPoint(a1);
    var a2  = illustration.fLazyAdd3DPoint(-0.5, 1.0,0, true);
    var a2_coords = illustration.fGet1DIndicesFrom3DPoint(a2);
    var a3  = illustration.fLazyAdd3DPoint(-0.2, 0.2, 0.8, true);
    var a3_coords = illustration.fGet1DIndicesFrom3DPoint(a3);

    var zero = illustration.fAdd1DPoint(0.0, false);
    var a1_proj = illustration.fAdd3DPoint(a1_coords.x, zero, a1_coords.z);
    var a2_proj = illustration.fAdd3DPoint(a2_coords.x, zero, a2_coords.z);
    var a3_proj = illustration.fAdd3DPoint(a3_coords.x, zero, a3_coords.z);

    obj = illustration.fAdd3DLine(minusX,plusX, BLACK_COLOR, 1, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(obj, [true, false]);
    obj = illustration.fAdd3DLine(minusY,plusY, BLACK_COLOR, 1, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(obj, [true, false]);

    var width_const = illustration.fAdd1DPoint(2.5, false);
    var mtx_x1 = illustration.fAdd1DPoint(-0.275, false);
    var mtx_y1 = illustration.fAdd1DPoint(-0.2, false);
    var height_1D_idx = illustration.fCreateFontHeight1DIdx();
    var mtx_y2 = illustration.fAddFunctionOfTwo1DPoints(mtx_y1, height_1D_idx, SAM_FUNC_SUB, false);
    var delta_x = illustration.fAddFunctionOfTwo1DPoints(height_1D_idx, width_const, SAM_FUNC_MUL, false);
    var mtx_x2  = illustration.fAddFunctionOfTwo1DPoints(mtx_x1, delta_x, SAM_FUNC_ADD, false);
    var mtx_x3  = illustration.fAddFunctionOfTwo1DPoints(mtx_x2, delta_x, SAM_FUNC_ADD, false);
    var mtx_y3  = illustration.fAddFunctionOfTwo1DPoints(mtx_y2, height_1D_idx, SAM_FUNC_SUB, false);
    var mtx_P11 = illustration.fAdd2DPoint(mtx_x1, mtx_y1);
    var mtx_P21 = illustration.fAdd2DPoint(mtx_x1, mtx_y2);
    var mtx_P31 = illustration.fAdd2DPoint(mtx_x1, mtx_y3);
    var mtx_P12 = illustration.fAdd2DPoint(mtx_x2, mtx_y1);
    var mtx_P22 = illustration.fAdd2DPoint(mtx_x2, mtx_y2);
    var mtx_P32 = illustration.fAdd2DPoint(mtx_x2, mtx_y3);
    var mtx_P13 = illustration.fAdd2DPoint(mtx_x3, mtx_y1);
    var mtx_P23 = illustration.fAdd2DPoint(mtx_x3, mtx_y2);
    var mtx_P33 = illustration.fAdd2DPoint(mtx_x3, mtx_y3);

    // set up the same figure in 3D
    var p1_idx = illustration.fLazyAdd3DPoint(-2, 0.0, -2, false);
    var p2_idx = illustration.fLazyAdd3DPoint(+2, 0.0, -2, false);
    var p3_idx = illustration.fLazyAdd3DPoint(+2, 0.0, +2, false);
    var p4_idx = illustration.fLazyAdd3DPoint(-2, 0.0, +2, false);

    // draw ground plane
    obj = illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 3.0, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);
    illustration.fSetVisibilityBooleans(obj, [false, true]);

    // draw axes
    obj = illustration.fAdd3DLine(origin, axis_x, BLACK_COLOR, 1, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd3DLine(origin, axis_y, BLACK_COLOR, 1, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd3DLine(origin, axis_z, BLACK_COLOR, 1, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);

    illustration.fAdd3DLine(origin, a1, RED_COLOR, 3, true, false, 6.0, 3.0);
    illustration.fAdd3DLine(origin, a2, GREEN_COLOR, 3, true, false, 6.0, 3.0);
    obj = illustration.fAdd3DLine(origin, a3, BLUE_COLOR, 3, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);

    // draw some lines and circles to better reveal the spatial relationships of the 3D vectors...
    obj = illustration.fAdd3DLine(a1_proj, a1, LIGHT_GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd3DLine(a2_proj, a2, LIGHT_GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd3DLine(a3_proj, a3, LIGHT_GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);

    obj = illustration.fAdd3DLine(a1_proj, origin, LIGHT_GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd3DLine(a2_proj, origin, LIGHT_GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd3DLine(a3_proj, origin, LIGHT_GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);

    obj = illustration.fAdd3DCirclePixelRadius(a1_proj, 3, 0, BLACK_COLOR, LIGHT_GRAY_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd3DCirclePixelRadius(a2_proj, 3, 0, BLACK_COLOR, LIGHT_GRAY_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd3DCirclePixelRadius(a3_proj, 3, 0, BLACK_COLOR, LIGHT_GRAY_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, [false, true]);

    // set up LaTeX formulae
    var mtx_A_y = illustration.fAddFunctionOfTwo1DPoints(mtx_y1, mtx_y2, SAM_FUNC_MEAN, false);
    var yfactor    = illustration.fAdd1DPoint(-0.4, false);
    var yfactor3x3 = illustration.fAdd1DPoint(-0.7, false);
    var y_delta_eq = illustration.fAddFunctionOfTwo1DPoints(height_1D_idx, yfactor, SAM_FUNC_MUL, false);
    var y_delta_eq3x3 = illustration.fAddFunctionOfTwo1DPoints(height_1D_idx, yfactor3x3, SAM_FUNC_MUL, false);
    var mtx_A_yy   = illustration.fAddFunctionOfTwo1DPoints(mtx_A_y, y_delta_eq, SAM_FUNC_ADD, false);
    var mtx_yy2    = illustration.fAddFunctionOfTwo1DPoints(mtx_y2, y_delta_eq3x3, SAM_FUNC_ADD, false);

    var mtx_A = illustration.fAdd2DPoint(mtx_x1, mtx_A_yy);
    var mtx_A2 = illustration.fAdd2DPoint(mtx_x1, mtx_yy2);
    var mtx_A_end = illustration.fAdd2DPoint(mtx_x2, mtx_A_yy);
    var mtx_A2_end = illustration.fAdd2DPoint(mtx_x3, mtx_yy2);
    obj = illustration.fAddPixelEquation(mtx_A, mtx_A, dx_offset, 0, "right", "middle");
    illustration.fSetVisibilityBooleans(obj, [true, false]);
    obj = illustration.fAddPixelEquation(mtx_A_end, mtx_A_end, dx2_offset, 1, "center", "middle");
    illustration.fSetVisibilityBooleans(obj, [true, false]);

    illustration.fAdd3DPixelEquationAtVectorEndPoint(2, origin, a1, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(3, origin, a2, 1.0);
    obj = illustration.fAdd3DPixelEquationAtVectorEndPoint(4, origin, a3, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);

    obj = illustration.fAddPixelEquation(mtx_A2, mtx_A2, dx_offset, 5, "right", "middle");
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAddPixelEquation(mtx_A2_end, mtx_A2_end, dx2_offset, 6, "center", "middle");
    illustration.fSetVisibilityBooleans(obj, [false, true]);


    // 2D matrix
    illustration.fAddText(mtx_P11, mtx_P11, RED_COLOR,   [a1_coords.x], 1, "right", "middle");
    illustration.fAddText(mtx_P21, mtx_P21, RED_COLOR,   [a1_coords.y], 1, "right", "middle");
    illustration.fAddText(mtx_P12, mtx_P12, GREEN_COLOR, [a2_coords.x], 1, "right", "middle");
    illustration.fAddText(mtx_P22, mtx_P22, GREEN_COLOR, [a2_coords.y], 1, "right", "middle");
    // ... and add the missing part to make it a 3D matrix:
    obj = illustration.fAddText(mtx_P31, mtx_P31, RED_COLOR,   [a1_coords.z], 1, "right", "middle");
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAddText(mtx_P32, mtx_P32, GREEN_COLOR, [a2_coords.z], 1, "right", "middle");
    illustration.fSetVisibilityBooleans(obj, [false, true]);

    obj = illustration.fAddText(mtx_P13, mtx_P13, BLUE_COLOR,   [a3_coords.x], 1, "right", "middle");
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAddText(mtx_P23, mtx_P23, BLUE_COLOR,   [a3_coords.y], 1, "right", "middle");
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAddText(mtx_P33, mtx_P33, BLUE_COLOR,   [a3_coords.z], 1, "right", "middle");
    illustration.fSetVisibilityBooleans(obj, [false, true]);
}


function fCH6_InitRotation2D(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("matrix_rotation2D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    const lower = -1.4;
    illustration = new SamIllustration3DObj(canvas, -2, lower, +2.0, +1.4, false, -1.75, -1.40, 1.75, 1.5, 1.0);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var phi = illustration.fAdd1DPoint(0.0, false);             // this is the rotation angle
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[0]  = phi;      // this is how we connect the "slider" to a 1D-value...


    var len = 0.4;
    var mx = illustration.fLazyAdd2DPoint(-len, 0.0, false);
    var px = illustration.fLazyAdd2DPoint(+len, 0.0, false);
    var my = illustration.fLazyAdd2DPoint(0.0 ,-len, false);
    var py = illustration.fLazyAdd2DPoint(0.0 ,+len, false);

    var A = illustration.fLazyAdd2DPoint(-1,-0.75,false);
    var B = illustration.fLazyAdd2DPoint(+1,-0.75,false);
    var C = illustration.fLazyAdd2DPoint(+1,+0.75,false);
    var D = illustration.fLazyAdd2DPoint(-1,+0.75,false);

    var M = illustration.fCreateRotation2DMatrix(phi);

    var MA = illustration.fMultiplyMatrixByVector2D(M, A);
    var MB = illustration.fMultiplyMatrixByVector2D(M, B);
    var MC = illustration.fMultiplyMatrixByVector2D(M, C);
    var MD = illustration.fMultiplyMatrixByVector2D(M, D);
    illustration.fAdd2DPolygon([A, B, C, D], 1.0, LIGHT_GRAY_COLOR, BLACK_COLOR, false);
    illustration.fAdd2DPolygon([MA, MB, MC, MD], 2.0, BLACK_COLOR, "rgba(100,100,255,0.5)", true);

    illustration.fAdd2DCircle(A, 0.05, 0.0, BLACK_COLOR, "rgba(255,0,0,0.25)", true);
    illustration.fAdd2DCircle(B, 0.05, 0.0, BLACK_COLOR, "rgba(0,255,0,0.25)", true);
    illustration.fAdd2DCircle(C, 0.05, 0.0, BLACK_COLOR, "rgba(0,0,255,0.25)", true);
    illustration.fAdd2DCircle(D, 0.05, 0.0, BLACK_COLOR, "rgba(255,255,0,0.25)", true);

    illustration.fAdd2DCircle(MA, 0.05, 0.0, BLACK_COLOR, "rgba(255,0,0,1.0)", true);
    illustration.fAdd2DCircle(MB, 0.05, 0.0, BLACK_COLOR, "rgba(0,255,0,1.0)", true);
    illustration.fAdd2DCircle(MC, 0.05, 0.0, BLACK_COLOR, "rgba(0,0,255,1.0)", true);
    illustration.fAdd2DCircle(MD, 0.05, 0.0, BLACK_COLOR, "rgba(255,255,0,1.0)", true);

    illustration.fAdd2DLine(mx, px, GRAY_COLOR, 1, true, false, 0,0);
    illustration.fAdd2DLine(my, py, GRAY_COLOR, 1, true, false, 0,0);

    var low  = illustration.fAdd1DPoint(lower, false);
    var height_1D_idx = illustration.fCreateFontHeight1DIdx();
    var y_pos = illustration.fAddFunctionOfTwo1DPoints(low, height_1D_idx, SAM_FUNC_ADD, false);
    illustration.fAdd2DEquationPlusUpdatable(CONST_ZERO, y_pos, 0.0, 0, phi, 2);
}

function fCH6_InitScaling2D(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("matrix_scaling2D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    const lower = -1.5;
    illustration = new SamIllustration3DObj(canvas, -2, lower, +2.0, +1.5, false, -1.75, -1.40, 1.75, 1.5, 1.0);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var x_scale = illustration.fAdd1DPoint(1.0, false);                 // this is the scale in x
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[0]  = x_scale;          // this is how we connect the "slider" to a 1D-value...

    var y_scale = illustration.fAdd1DPoint(1.0, false);                 // this is the scale in y
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[1]  = y_scale;          // this is how we connect the "slider" to a 1D-value...


    var len = 0.4;
    var mx = illustration.fLazyAdd2DPoint(-len, 0.0, false);
    var px = illustration.fLazyAdd2DPoint(+len, 0.0, false);
    var my = illustration.fLazyAdd2DPoint(0.0 ,-len, false);
    var py = illustration.fLazyAdd2DPoint(0.0 ,+len, false);

    var A = illustration.fLazyAdd2DPoint(-1,-0.75,false);
    var B = illustration.fLazyAdd2DPoint(+1,-0.75,false);
    var C = illustration.fLazyAdd2DPoint(+1,+0.75,false);
    var D = illustration.fLazyAdd2DPoint(-1,+0.75,false);

    var M = illustration.fCreateScaling2DMatrix(x_scale, y_scale);

    var MA = illustration.fMultiplyMatrixByVector2D(M, A);
    var MB = illustration.fMultiplyMatrixByVector2D(M, B);
    var MC = illustration.fMultiplyMatrixByVector2D(M, C);
    var MD = illustration.fMultiplyMatrixByVector2D(M, D);
    illustration.fAdd2DPolygon([A, B, C, D], 1.0, LIGHT_GRAY_COLOR, BLACK_COLOR, false);
    illustration.fAdd2DPolygon([MA, MB, MC, MD], 2.0, BLACK_COLOR, "rgba(100,100,255,0.5)", true);

    illustration.fAdd2DCircle(A, 0.05, 0.0, BLACK_COLOR, "rgba(255,0,0,0.25)", true);
    illustration.fAdd2DCircle(B, 0.05, 0.0, BLACK_COLOR, "rgba(0,255,0,0.25)", true);
    illustration.fAdd2DCircle(C, 0.05, 0.0, BLACK_COLOR, "rgba(0,0,255,0.25)", true);
    illustration.fAdd2DCircle(D, 0.05, 0.0, BLACK_COLOR, "rgba(255,255,0,0.25)", true);

    illustration.fAdd2DCircle(MA, 0.05, 0.0, BLACK_COLOR, "rgba(255,0,0,1.0)", true);
    illustration.fAdd2DCircle(MB, 0.05, 0.0, BLACK_COLOR, "rgba(0,255,0,1.0)", true);
    illustration.fAdd2DCircle(MC, 0.05, 0.0, BLACK_COLOR, "rgba(0,0,255,1.0)", true);
    illustration.fAdd2DCircle(MD, 0.05, 0.0, BLACK_COLOR, "rgba(255,255,0,1.0)", true);

    var zero = illustration.fAdd1DPoint(0.0, false);
    var low  = illustration.fAdd1DPoint(lower, false);
    var half = illustration.fAdd1DPoint(0.5, false);
    var height_1D_idx = illustration.fCreateFontHeight1DIdx();
    var half_height = illustration.fAddFunctionOfTwo1DPoints(half, height_1D_idx, SAM_FUNC_MUL, false);
    var y_pos = illustration.fAddFunctionOfTwo1DPoints(low, height_1D_idx, SAM_FUNC_ADD, false);
    var y_pos2 = illustration.fAddFunctionOfTwo1DPoints(y_pos, height_1D_idx, SAM_FUNC_ADD, false);
    var y_pos3 = illustration.fAddFunctionOfTwo1DPoints(y_pos2, half_height, SAM_FUNC_ADD, false);

    illustration.fAdd2DLine(mx, px, GRAY_COLOR, 1, true, false, 0,0);
    illustration.fAdd2DLine(my, py, GRAY_COLOR, 1, true, false, 0,0);

    illustration.fAdd2DEquationPlusUpdatable(CONST_ZERO, y_pos,  0.0, 1, y_scale, 2);
    illustration.fAdd2DEquationPlusUpdatable(CONST_ZERO, y_pos3, 0.0, 0, x_scale, 2);
}

function fCH6_InitShearing2D(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("matrix_shearing2D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    const lower = -1.0;
    illustration = new SamIllustration3DObj(canvas, -2, lower, +2.0, +1.0, false, -1.75, -1.40, 1.75, 1.5, 0.675);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var shear_factor = illustration.fAdd1DPoint(0.0, false);            // this is the shear in x as a function of y
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[0]  = shear_factor;     // this is how we connect the "slider" to a 1D-value...

    var len = 0.4;
    var mx = illustration.fLazyAdd2DPoint(-len, 0.0, false);
    var px = illustration.fLazyAdd2DPoint(+len, 0.0, false);
    var my = illustration.fLazyAdd2DPoint(0.0 ,-len, false);
    var py = illustration.fLazyAdd2DPoint(0.0 ,+len, false);

    var A = illustration.fLazyAdd2DPoint(-1,-0.75,false);
    var B = illustration.fLazyAdd2DPoint(+1,-0.75,false);
    var C = illustration.fLazyAdd2DPoint(+1,+0.75,false);
    var D = illustration.fLazyAdd2DPoint(-1,+0.75,false);

    var M = illustration.fCreateShearing2DMatrix(shear_factor, true);

    var MA = illustration.fMultiplyMatrixByVector2D(M, A);
    var MB = illustration.fMultiplyMatrixByVector2D(M, B);
    var MC = illustration.fMultiplyMatrixByVector2D(M, C);
    var MD = illustration.fMultiplyMatrixByVector2D(M, D);
    illustration.fAdd2DPolygon([A, B, C, D], 1.0, LIGHT_GRAY_COLOR, BLACK_COLOR, false);
    illustration.fAdd2DPolygon([MA, MB, MC, MD], 2.0, BLACK_COLOR, "rgba(100,100,255,0.5)", true);

    illustration.fAdd2DCircle(A, 0.05, 0.0, BLACK_COLOR, "rgba(255,0,0,0.25)", true);
    illustration.fAdd2DCircle(B, 0.05, 0.0, BLACK_COLOR, "rgba(0,255,0,0.25)", true);
    illustration.fAdd2DCircle(C, 0.05, 0.0, BLACK_COLOR, "rgba(0,0,255,0.25)", true);
    illustration.fAdd2DCircle(D, 0.05, 0.0, BLACK_COLOR, "rgba(255,255,0,0.25)", true);

    illustration.fAdd2DCircle(MA, 0.05, 0.0, BLACK_COLOR, "rgba(255,0,0,1.0)", true);
    illustration.fAdd2DCircle(MB, 0.05, 0.0, BLACK_COLOR, "rgba(0,255,0,1.0)", true);
    illustration.fAdd2DCircle(MC, 0.05, 0.0, BLACK_COLOR, "rgba(0,0,255,1.0)", true);
    illustration.fAdd2DCircle(MD, 0.05, 0.0, BLACK_COLOR, "rgba(255,255,0,1.0)", true);

    illustration.fAdd2DLine(mx, px, GRAY_COLOR, 1, true, false, 0,0);
    illustration.fAdd2DLine(my, py, GRAY_COLOR, 1, true, false, 0,0);

    var low  = illustration.fAdd1DPoint(lower, false);
    var height_1D_idx = illustration.fCreateFontHeight1DIdx();
    var y_pos = illustration.fAddFunctionOfTwo1DPoints(low, height_1D_idx, SAM_FUNC_ADD, false);
    illustration.fAdd2DEquationPlusUpdatable(CONST_ZERO, y_pos, 0.0, 0, shear_factor, 2);
}

function fCH6_InitMatricesNoCommute2D(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("matrix_nocommute2D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;


    const lower = -2.8;
    illustration = new SamIllustration3DObj(canvas, -4, lower, +4.0, -lower, false, -1.75, -1.40, 1.75, 1.5, 1.4);

    const ul_x  = -2.0;     // upper left center
    const ul_y  = +1.4;
    const ll_x  = -2.0;     // lower left center
    const ll_y  = -1.4;
    const lr_x  = +2.0;     // lower right center
    const lr_y  = -1.4;
    const ur_x  = +2.0;     // upper right center
    const ur_y  = +1.4;



    var UL = illustration.fLazyAdd2DPoint(ul_x, ul_y, false);
    var LL = illustration.fLazyAdd2DPoint(ll_x, ll_y, false);
    var UR = illustration.fLazyAdd2DPoint(ur_x, ur_y, false);
    var LR = illustration.fLazyAdd2DPoint(lr_x, lr_y, false);

    var len = 0.4;
    var px = illustration.fLazyAdd2DPoint(+len, 0.0, false);
    var py = illustration.fLazyAdd2DPoint(0.0 ,+len, false);

    var mulx = illustration.fSub2DVectors(UL, px);
    var pulx = illustration.fAdd2DVectors(UL, px);
    var mllx = illustration.fSub2DVectors(LL, px);
    var pllx = illustration.fAdd2DVectors(LL, px);
    var murx = illustration.fSub2DVectors(UR, px);
    var purx = illustration.fAdd2DVectors(UR, px);
    var mlrx = illustration.fSub2DVectors(LR, px);
    var plrx = illustration.fAdd2DVectors(LR, px);

    var muly = illustration.fSub2DVectors(UL, py);
    var puly = illustration.fAdd2DVectors(UL, py);
    var mlly = illustration.fSub2DVectors(LL, py);
    var plly = illustration.fAdd2DVectors(LL, py);
    var mury = illustration.fSub2DVectors(UR, py);
    var pury = illustration.fAdd2DVectors(UR, py);
    var mlry = illustration.fSub2DVectors(LR, py);
    var plry = illustration.fAdd2DVectors(LR, py);


    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var phi   = illustration.fAdd1DPoint(0.785398, false);              // this is the rotation angle
    var shear = illustration.fAdd1DPoint(0.3, false);                   // this is the shear factor
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[1]  = phi;              // this is how we connect the "slider" to a 1D-value...
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[0]  = shear;

    var p1 = illustration.fLazyAdd2DPoint(0.0, lower, false);
    var p2 = illustration.fLazyAdd2DPoint(0.0, -lower, false);
    var p3 = illustration.fLazyAdd2DPoint(-4.0, 0.0, false);
    var p4 = illustration.fLazyAdd2DPoint(+4.0, 0.0, false);

    illustration.fAdd2DLine(p1, p2, LIGHT_GRAY_COLOR, 1.0, false, false, 0.0, 0.0);
    illustration.fAdd2DLine(p3, p4, LIGHT_GRAY_COLOR, 1.0, false, false, 0.0, 0.0);
    // this is the rectangle that we will transform
    var A = illustration.fLazyAdd2DPoint(-1,-0.75,false);
    var B = illustration.fLazyAdd2DPoint(+1,-0.75,false);
    var C = illustration.fLazyAdd2DPoint(+1,+0.75,false);
    var D = illustration.fLazyAdd2DPoint(-1,+0.75,false);

    var M_shear = illustration.fCreateShearing2DMatrix(shear, true);
    var M_rot   = illustration.fCreateRotation2DMatrix(phi);
    var M_SR    = illustration.fMultiplyMatrixByMatrix2D(M_shear, M_rot);
    var M_RS    = illustration.fMultiplyMatrixByMatrix2D(M_rot, M_shear);

    var MAs = illustration.fMultiplyMatrixByVector2D(M_shear, A);       // s means shear
    var MBs = illustration.fMultiplyMatrixByVector2D(M_shear, B);
    var MCs = illustration.fMultiplyMatrixByVector2D(M_shear, C);
    var MDs = illustration.fMultiplyMatrixByVector2D(M_shear, D);

    var MAr = illustration.fMultiplyMatrixByVector2D(M_rot, A);       // r means rotate
    var MBr = illustration.fMultiplyMatrixByVector2D(M_rot, B);
    var MCr = illustration.fMultiplyMatrixByVector2D(M_rot, C);
    var MDr = illustration.fMultiplyMatrixByVector2D(M_rot, D);

    var MAsr = illustration.fMultiplyMatrixByVector2D(M_SR, A);       // SR = shear then rotate
    var MBsr = illustration.fMultiplyMatrixByVector2D(M_SR, B);
    var MCsr = illustration.fMultiplyMatrixByVector2D(M_SR, C);
    var MDsr = illustration.fMultiplyMatrixByVector2D(M_SR, D);

    var MArs = illustration.fMultiplyMatrixByVector2D(M_RS, A);       // RS = rotate then shear
    var MBrs = illustration.fMultiplyMatrixByVector2D(M_RS, B);
    var MCrs = illustration.fMultiplyMatrixByVector2D(M_RS, C);
    var MDrs = illustration.fMultiplyMatrixByVector2D(M_RS, D);

    var MAst_ul = illustration.fAdd2DVectors(MAs, UL);                  // t_ul means translated to ul
    var MBst_ul = illustration.fAdd2DVectors(MBs, UL);
    var MCst_ul = illustration.fAdd2DVectors(MCs, UL);
    var MDst_ul = illustration.fAdd2DVectors(MDs, UL);

    var MArt_ll = illustration.fAdd2DVectors(MAr, LL);                  // t_ll means translated to ll
    var MBrt_ll = illustration.fAdd2DVectors(MBr, LL);
    var MCrt_ll = illustration.fAdd2DVectors(MCr, LL);
    var MDrt_ll = illustration.fAdd2DVectors(MDr, LL);

    var MAsrt_ur = illustration.fAdd2DVectors(MAsr, UR);                  // t_ur means translated to ur
    var MBsrt_ur = illustration.fAdd2DVectors(MBsr, UR);
    var MCsrt_ur = illustration.fAdd2DVectors(MCsr, UR);
    var MDsrt_ur = illustration.fAdd2DVectors(MDsr, UR);

    var MArst_lr = illustration.fAdd2DVectors(MArs, LR);                  // t_lr means translated to lr
    var MBrst_lr = illustration.fAdd2DVectors(MBrs, LR);
    var MCrst_lr = illustration.fAdd2DVectors(MCrs, LR);
    var MDrst_lr = illustration.fAdd2DVectors(MDrs, LR);

    var At_ul = illustration.fAdd2DVectors(A, UL);
    var Bt_ul = illustration.fAdd2DVectors(B, UL);
    var Ct_ul = illustration.fAdd2DVectors(C, UL);
    var Dt_ul = illustration.fAdd2DVectors(D, UL);

    var At_ll = illustration.fAdd2DVectors(A, LL);
    var Bt_ll = illustration.fAdd2DVectors(B, LL);
    var Ct_ll = illustration.fAdd2DVectors(C, LL);
    var Dt_ll = illustration.fAdd2DVectors(D, LL);


    // render upper left
    illustration.fAdd2DPolygon([At_ul, Bt_ul, Ct_ul, Dt_ul], 1.0, LIGHT_GRAY_COLOR, BLACK_COLOR, false);
    illustration.fAdd2DPolygon([MAst_ul, MBst_ul, MCst_ul, MDst_ul], 2.0, BLACK_COLOR, "rgba(100,100,255,0.5)", true);

    illustration.fAdd2DCircle(At_ul, 0.05, 0.0, BLACK_COLOR, "rgba(255,0,0,0.25)", true);
    illustration.fAdd2DCircle(Bt_ul, 0.05, 0.0, BLACK_COLOR, "rgba(0,255,0,0.25)", true);
    illustration.fAdd2DCircle(Ct_ul, 0.05, 0.0, BLACK_COLOR, "rgba(0,0,255,0.25)", true);
    illustration.fAdd2DCircle(Dt_ul, 0.05, 0.0, BLACK_COLOR, "rgba(255,255,0,0.25)", true);

    illustration.fAdd2DCircle(MAst_ul, 0.05, 0.0, BLACK_COLOR, "rgba(255,0,0,1.0)", true);
    illustration.fAdd2DCircle(MBst_ul, 0.05, 0.0, BLACK_COLOR, "rgba(0,255,0,1.0)", true);
    illustration.fAdd2DCircle(MCst_ul, 0.05, 0.0, BLACK_COLOR, "rgba(0,0,255,1.0)", true);
    illustration.fAdd2DCircle(MDst_ul, 0.05, 0.0, BLACK_COLOR, "rgba(255,255,0,1.0)", true);

    // render lower left
    illustration.fAdd2DPolygon([At_ll, Bt_ll, Ct_ll, Dt_ll], 1.0, LIGHT_GRAY_COLOR, BLACK_COLOR, false);
    illustration.fAdd2DPolygon([MArt_ll, MBrt_ll, MCrt_ll, MDrt_ll], 2.0, BLACK_COLOR, "rgba(100,100,255,0.5)", true);

    illustration.fAdd2DCircle(At_ll, 0.05, 0.0, BLACK_COLOR, "rgba(255,0,0,0.25)", true);
    illustration.fAdd2DCircle(Bt_ll, 0.05, 0.0, BLACK_COLOR, "rgba(0,255,0,0.25)", true);
    illustration.fAdd2DCircle(Ct_ll, 0.05, 0.0, BLACK_COLOR, "rgba(0,0,255,0.25)", true);
    illustration.fAdd2DCircle(Dt_ll, 0.05, 0.0, BLACK_COLOR, "rgba(255,255,0,0.25)", true);

    illustration.fAdd2DCircle(MArt_ll, 0.05, 0.0, BLACK_COLOR, "rgba(255,0,0,1.0)", true);
    illustration.fAdd2DCircle(MBrt_ll, 0.05, 0.0, BLACK_COLOR, "rgba(0,255,0,1.0)", true);
    illustration.fAdd2DCircle(MCrt_ll, 0.05, 0.0, BLACK_COLOR, "rgba(0,0,255,1.0)", true);
    illustration.fAdd2DCircle(MDrt_ll, 0.05, 0.0, BLACK_COLOR, "rgba(255,255,0,1.0)", true);

    // render upper left
    //illustration.fAdd2DPolygon([At_ll, Bt_ll, Ct_ll, Dt_ll], 1.0, LIGHT_GRAY_COLOR, BLACK_COLOR, false);
    illustration.fAdd2DPolygon([MAsrt_ur, MBsrt_ur, MCsrt_ur, MDsrt_ur], 2.0, BLACK_COLOR, "rgba(100,100,255,0.5)", true);
    illustration.fAdd2DCircle(MAsrt_ur, 0.05, 0.0, BLACK_COLOR, "rgba(255,0,0,1.0)", true);
    illustration.fAdd2DCircle(MBsrt_ur, 0.05, 0.0, BLACK_COLOR, "rgba(0,255,0,1.0)", true);
    illustration.fAdd2DCircle(MCsrt_ur, 0.05, 0.0, BLACK_COLOR, "rgba(0,0,255,1.0)", true);
    illustration.fAdd2DCircle(MDsrt_ur, 0.05, 0.0, BLACK_COLOR, "rgba(255,255,0,1.0)", true);

    // render lower left
    //illustration.fAdd2DPolygon([At_ll, Bt_ll, Ct_ll, Dt_ll], 1.0, LIGHT_GRAY_COLOR, BLACK_COLOR, false);
    illustration.fAdd2DPolygon([MArst_lr, MBrst_lr, MCrst_lr, MDrst_lr], 2.0, BLACK_COLOR, "rgba(100,100,255,0.5)", true);
    illustration.fAdd2DCircle(MArst_lr, 0.05, 0.0, BLACK_COLOR, "rgba(255,0,0,1.0)", true);
    illustration.fAdd2DCircle(MBrst_lr, 0.05, 0.0, BLACK_COLOR, "rgba(0,255,0,1.0)", true);
    illustration.fAdd2DCircle(MCrst_lr, 0.05, 0.0, BLACK_COLOR, "rgba(0,0,255,1.0)", true);
    illustration.fAdd2DCircle(MDrst_lr, 0.05, 0.0, BLACK_COLOR, "rgba(255,255,0,1.0)", true);

    var delta_offset = illustration.fLazyAdd2DPoint(-2.0, 0.0);
    var pos;

    pos = illustration.fLazyAdd2DPoint(-3.9, 0.1);
    illustration.fAddPixelEquation(pos, pos, delta_offset, 0, "left", "bottom");

    pos = illustration.fLazyAdd2DPoint(-3.9, -0.1);
    illustration.fAddPixelEquation(pos, pos, delta_offset, 1, "left", "top");

    pos = illustration.fLazyAdd2DPoint(0.1, 0.1);
    illustration.fAddPixelEquation(pos, pos, delta_offset, 2, "left", "bottom");

    pos = illustration.fLazyAdd2DPoint(0.1, -0.1);
    illustration.fAddPixelEquation(pos, pos, delta_offset, 3, "left", "top");

    illustration.fAdd2DLine(mulx, pulx, GRAY_COLOR, 1, true, false, 0,0);
    illustration.fAdd2DLine(muly, puly, GRAY_COLOR, 1, true, false, 0,0);

    illustration.fAdd2DLine(murx, purx, GRAY_COLOR, 1, true, false, 0,0);
    illustration.fAdd2DLine(mury, pury, GRAY_COLOR, 1, true, false, 0,0);

    illustration.fAdd2DLine(mllx, pllx, GRAY_COLOR, 1, true, false, 0,0);
    illustration.fAdd2DLine(mlly, plly, GRAY_COLOR, 1, true, false, 0,0);

    illustration.fAdd2DLine(mlrx, plrx, GRAY_COLOR, 1, true, false, 0,0);
    illustration.fAdd2DLine(mlry, plry, GRAY_COLOR, 1, true, false, 0,0);
}

function fCH6_InitImageTransform(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("matrix_image_transform_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -2.5, -1.0, +2.5, +1.0, false, -1.75, -1.40, 1.75, 1.5, 0.98);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var img_origin = illustration.fLazyAdd2DPoint(-2.25, 1.00, false);
    var img = illustration.fAddImage("image.png", img_origin, 0.40, 1.0);

    var m00 = illustration.fAdd1DPoint(0.0, false);
    var m01 = illustration.fAdd1DPoint(0.0, false);
    var m02 = illustration.fAdd1DPoint(1.0, false);

    var m10 = illustration.fAdd1DPoint(0.0, false);
    var m11 = illustration.fAdd1DPoint(1.0, false);
    var m21 = illustration.fAdd1DPoint(0.0, false);

    var m20 = illustration.fAdd1DPoint(1.0, false);
    var m12 = illustration.fAdd1DPoint(0.0, false);
    var m22 = illustration.fAdd1DPoint(0.0, false);

    illustration.mInputDictionary[samKey("m00_number_idx")] = m00;      // this maps the input with id "m22_number_idx" (see .tex file) to M.m00
    illustration.mInputDictionary[samKey("m10_number_idx")] = m10;
    illustration.mInputDictionary[samKey("m20_number_idx")] = m20;

    illustration.mInputDictionary[samKey("m01_number_idx")] = m01;
    illustration.mInputDictionary[samKey("m11_number_idx")] = m11;
    illustration.mInputDictionary[samKey("m21_number_idx")] = m21;

    illustration.mInputDictionary[samKey("m02_number_idx")] = m02;
    illustration.mInputDictionary[samKey("m12_number_idx")] = m12;
    illustration.mInputDictionary[samKey("m22_number_idx")] = m22;

    var M = {m00:m00, m01:m01, m02:m02,
             m10:m10, m11:m11, m12:m12,
             m20:m20, m21:m21, m22:m22};

    var img_origin2 = illustration.fLazyAdd2DPoint(0.25, 1.00, false);
    illustration.fAddTransformedImage(img, M, img_origin2, 0.4, 1.0);
}

function fCH6_InitMatrixInverse2DVisualization(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("mtx_inverse_2d_visualization_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -3.0, -2.0, +3.0, +3.0, true, -2.75, -1.75, 2.75, 2.75, 1.2);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mGridSize = 1.0;
    illustration.mSquareSize = 0.5;

    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var origin = illustration.fLazyAdd2DPoint(0,0, false);

    const angle = Math.PI/6.0;
    // notice that the first column of the four coords below is a rotation matrix
    // second column is a shearing matrix
    var a1x = illustration.fAdd1DPointArray([+Math.cos(angle), 1.0, 2.0], true);
    var a1y = illustration.fAdd1DPointArray([+Math.sin(angle), 0.0, 0.0 ], true);
    var a2x = illustration.fAdd1DPointArray([-Math.sin(angle), 0.7, 0.0], true);
    var a2y = illustration.fAdd1DPointArray([+Math.cos(angle), 1.0, 0.4], true);

    var a1  = illustration.fAdd2DPoint(a1x, a1y);
    var a2  = illustration.fAdd2DPoint(a2x, a2y);
    var a1a2 = illustration.fAdd2DVectors(a1,a2, false);
    var M = { m00: a1x, m01: a2x,
              m10: a1y, m11: a2y};

    // draw determinant poly
    illustration.fAdd2DPolygon([origin, a1, a1a2, a2], 1.0, LIGHT_GRAY_COLOR, "rgba(150,150,150,0.2)", true);

    const c_mtx_y_middle = -1.4;
    const c_mtx_x = -1.5;
    var y_middle = illustration.fAdd1DPoint(c_mtx_y_middle, false);
    var x = illustration.fAdd1DPoint(c_mtx_x, false);

    // render matrix
    illustration.fAdd2x2MatrixUpdatable(x, y_middle, 2.5, 0, 1, M, RED_COLOR, GREEN_COLOR);

    // render inverse matrix
    const c_imtx_x = 1.5;
    var ix = illustration.fAdd1DPoint(c_imtx_x, false);
    var iM = illustration.fCreate2DMatrixInverse(M);
    illustration.fAdd2x2MatrixUpdatable(ix, y_middle, 2.5, 4, 5, iM, BLUE_COLOR, YELLOW_COLOR);

    // render column vectors of inverse matrix
    var ia1 = illustration.fAdd2DPoint(iM.m00, iM.m10);
    var ia2 = illustration.fAdd2DPoint(iM.m01, iM.m11);
    var ia1a2 = illustration.fAdd2DVectors(ia1, ia2, false);
    illustration.fAdd2DPolygon([origin, ia1, ia1a2, ia2], 1.0, LIGHT_GRAY_COLOR, "rgba(150,150,150,0.2)", true);
    illustration.fAdd2DLine(origin, ia1, BLUE_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fAdd2DLine(origin, ia2, YELLOW_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fAdd2DLine(origin, a1, RED_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fAdd2DLine(origin, a2, GREEN_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(2, origin, a1, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(3, origin, a2, 1.0);

    // workaround: to get the mCurrentAnimationStep to work without having any animated objects (it is only the points that change).
    var c = illustration.fLazyAdd2DPoint(100, 100, false);          // not visible!!
    var cc = illustration.fAdd2DCirclePixelRadius(c, 10, 0.0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fSetVisibilityBooleans(cc, [false,false,false]);

}

function fCH6_InitFauxInverse2D(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("matrix_inverse_au_faux_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    const lower = -1.5;
    illustration = new SamIllustration3DObj(canvas, -2, lower, +2.0, +1.5, false, -1.75, -1.40, 1.75, 1.5, 1.0);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var phi = illustration.fAdd1DPoint(0.3, false);
    var shear = illustration.fAdd1DPoint(0.2, false);
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[0] = phi;
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[1]  = shear;

    var minus_phi   = illustration.fAddFunctionOfTwo1DPoints(CONST_ZERO, phi, SAM_FUNC_SUB, false);
    var minus_shear = illustration.fAddFunctionOfTwo1DPoints(CONST_ZERO, shear, SAM_FUNC_SUB, false);

    var len = 0.4;
    var mx = illustration.fLazyAdd2DPoint(-len, 0.0, false);
    var px = illustration.fLazyAdd2DPoint(+len, 0.0, false);
    var my = illustration.fLazyAdd2DPoint(0.0 ,-len, false);
    var py = illustration.fLazyAdd2DPoint(0.0 ,+len, false);

    var A = illustration.fLazyAdd2DPoint(-1.0, -1.0,false);
    var B = illustration.fLazyAdd2DPoint(+1.0, -1.0,false);
    var C = illustration.fLazyAdd2DPoint(+1.0, +1.0,false);
    var D = illustration.fLazyAdd2DPoint(-1.0, +1.0,false);

    var R  = illustration.fCreateRotation2DMatrix(phi);
    var H  = illustration.fCreateShearing2DMatrix(shear, true);
    var iR = illustration.fCreateRotation2DMatrix(minus_phi);
    var iH = illustration.fCreateShearing2DMatrix(minus_shear, true);

    var RH = illustration.fMultiplyMatrixByMatrix2D(R, H);
    var RHiR = illustration.fMultiplyMatrixByMatrix2D(RH, iR);
    var RHiRiH = illustration.fMultiplyMatrixByMatrix2D(RHiR, iH);

    var MA = illustration.fMultiplyMatrixByVector2D(RHiRiH, A);
    var MB = illustration.fMultiplyMatrixByVector2D(RHiRiH, B);
    var MC = illustration.fMultiplyMatrixByVector2D(RHiRiH, C);
    var MD = illustration.fMultiplyMatrixByVector2D(RHiRiH, D);
    illustration.fAdd2DPolygon([A, B, C, D], 1.0, LIGHT_GRAY_COLOR, BLACK_COLOR, false);
    illustration.fAdd2DPolygon([MA, MB, MC, MD], 2.0, BLACK_COLOR, "rgba(100,100,255,0.5)", true);

    illustration.fAdd2DCircle(A, 0.05, 0.0, BLACK_COLOR, "rgba(255,0,0,0.25)", true);
    illustration.fAdd2DCircle(B, 0.05, 0.0, BLACK_COLOR, "rgba(0,255,0,0.25)", true);
    illustration.fAdd2DCircle(C, 0.05, 0.0, BLACK_COLOR, "rgba(0,0,255,0.25)", true);
    illustration.fAdd2DCircle(D, 0.05, 0.0, BLACK_COLOR, "rgba(255,255,0,0.25)", true);

    illustration.fAdd2DCircle(MA, 0.05, 0.0, BLACK_COLOR, "rgba(255,0,0,1.0)", true);
    illustration.fAdd2DCircle(MB, 0.05, 0.0, BLACK_COLOR, "rgba(0,255,0,1.0)", true);
    illustration.fAdd2DCircle(MC, 0.05, 0.0, BLACK_COLOR, "rgba(0,0,255,1.0)", true);
    illustration.fAdd2DCircle(MD, 0.05, 0.0, BLACK_COLOR, "rgba(255,255,0,1.0)", true);

    var low  = illustration.fAdd1DPoint(lower, false);
    var half = illustration.fAdd1DPoint(0.5, false);
    var height_1D_idx = illustration.fCreateFontHeight1DIdx();
    var half_height = illustration.fAddFunctionOfTwo1DPoints(half, height_1D_idx, SAM_FUNC_MUL, false);
    var y_pos = illustration.fAddFunctionOfTwo1DPoints(low, height_1D_idx, SAM_FUNC_ADD, false);
    var y_pos2 = illustration.fAddFunctionOfTwo1DPoints(y_pos, height_1D_idx, SAM_FUNC_ADD, false);
    var y_pos3 = illustration.fAddFunctionOfTwo1DPoints(y_pos2, half_height, SAM_FUNC_ADD, false);

    illustration.fAdd2DEquationPlusUpdatable(CONST_ZERO, y_pos,  0.0, 1, shear, 2);
    illustration.fAdd2DEquationPlusUpdatable(CONST_ZERO, y_pos3, 0.0, 0, phi, 2);

    illustration.fAdd2DLine(mx, px, GRAY_COLOR, 1, true, false, 0,0);
    illustration.fAdd2DLine(my, py, GRAY_COLOR, 1, true, false, 0,0);
}

function fCH6_InitOrthoTimesOrtho2DVisualization(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("mtx_ortho_times_ortho_2d_visualization_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -3.0, -2.0, +3.0, +2.0, true, -2.75, -1.75, 2.75, 1.75, 1.0);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mGridSize = 1.0;
    illustration.mSquareSize = 0.5;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    //var height = illustration.fCreateFontHeight1DIdx();
    //var height2= illustration.fAddFunctionOfTwo1DPoints(height, CONST_TWO, SAM_FUNC_MUL, false);

    var phi1 = illustration.fAdd1DPoint(0.3, false);
    var phi2 = illustration.fAdd1DPoint(0.7, false);
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[0]  = phi1;
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[1]  = phi2;

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var origin = illustration.fLazyAdd2DPoint(0,0, false);

    var A = illustration.fCreateRotation2DMatrix(phi1);
    var B = illustration.fCreateRotation2DMatrix(phi2);
    var AB = illustration.fMultiplyMatrixByMatrix2D(A,B);

    var a1 = illustration.fAdd2DPoint(A.m00, A.m10);
    var a2 = illustration.fAdd2DPoint(A.m01, A.m11);
    var b1 = illustration.fAdd2DPoint(B.m00, B.m10);
    var b2 = illustration.fAdd2DPoint(B.m01, B.m11);
    var ab1 = illustration.fAdd2DPoint(AB.m00, AB.m10);
    var ab2 = illustration.fAdd2DPoint(AB.m01, AB.m11);

    var b1t = illustration.fAdd2DPoint(B.m00, B.m01);
    var b2t = illustration.fAdd2DPoint(B.m10, B.m11);

    var a1a2 = illustration.fAdd2DVectors(a1,a2, false);
    var b1b2 = illustration.fAdd2DVectors(b1,b2, false);
    var ab1ab2 = illustration.fAdd2DVectors(ab1,ab2, false);

    var idx;
    // draw determinant poly
    idx = illustration.fAdd2DPolygon([origin, a1, a1a2, a2], 1.0, LIGHT_GRAY_COLOR, "rgba(150,150,150,0.2)", true);
    illustration.fSetVisibilityBooleans(idx, [true, false, true]);
    idx = illustration.fAdd2DPolygon([origin, b1, b1b2, b2], 1.0, LIGHT_GRAY_COLOR, "rgba(150,150,150,0.2)", true);
    illustration.fSetVisibilityBooleans(idx, [false, true]);

    idx = illustration.fAdd2DPolygon([origin, ab1, ab1ab2, ab2], 1.0, LIGHT_GRAY_COLOR, "rgba(100,200,200,0.2)", true);
    illustration.fSetVisibilityBooleans(idx, [false, false, true]);

    idx = illustration.fAdd2DLine(origin, b1t, "rgba(100,100,100,0.5)", 2, true, true, 3.0, 1.0);
    illustration.fSetVisibilityBooleans(idx, [false, true]);
    idx = illustration.fAdd2DLine(origin, b2t, "rgba(100,100,100,0.5)", 2, true, true, 3.0, 1.0);
    illustration.fSetVisibilityBooleans(idx, [false, true]);

    idx = illustration.fAdd2DLine(origin, a1, RED_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fSetVisibilityBooleans(idx, [true, false, true]);
    idx = illustration.fAdd2DLine(origin, a2, GREEN_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fSetVisibilityBooleans(idx, [true, false, true]);
    idx = illustration.fAdd2DLine(origin, b1, BLUE_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fSetVisibilityBooleans(idx, [false, true]);
    idx = illustration.fAdd2DLine(origin, b2, YELLOW_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fSetVisibilityBooleans(idx, [false, true]);

    idx = illustration.fAdd2DLine(origin, ab1, BLACK_COLOR, 4, true, false, 0.0, 0.0);
    illustration.fSetVisibilityBooleans(idx, [false, false, true]);
    idx = illustration.fAdd2DLine(origin, ab2, BLACK_COLOR, 4, true, false, 0.0, 0.0);
    illustration.fSetVisibilityBooleans(idx, [false, false, true]);
    idx = illustration.fAdd2DPixelEquationAtVectorEndPoint(0, origin, a1, 1.0);
    illustration.fSetVisibilityBooleans(idx, [true, false, true]);
    idx = illustration.fAdd2DPixelEquationAtVectorEndPoint(1, origin, a2, 1.0);
    illustration.fSetVisibilityBooleans(idx, [true, false, true]);
    idx = illustration.fAdd2DPixelEquationAtVectorEndPoint(2, origin, b1, 1.0);
    illustration.fSetVisibilityBooleans(idx, [false, true]);
    idx = illustration.fAdd2DPixelEquationAtVectorEndPoint(3, origin, b2, 1.0);
    illustration.fSetVisibilityBooleans(idx, [false, true]);
    idx = illustration.fAdd2DPixelEquationAtVectorEndPoint(4, origin, ab1, 1.0);
    illustration.fSetVisibilityBooleans(idx, [false, false, true]);
    idx = illustration.fAdd2DPixelEquationAtVectorEndPoint(5, origin, ab2, 1.0);
    illustration.fSetVisibilityBooleans(idx, [false, false, true]);

    idx = illustration.fAdd2DPixelEquationAtVectorEndPoint(6, origin, b1t, 1.0);
    illustration.fSetVisibilityBooleans(idx, [false, true]);
    idx = illustration.fAdd2DPixelEquationAtVectorEndPoint(7, origin, b2t, 1.0);
    illustration.fSetVisibilityBooleans(idx, [false, true]);
}

function fCH6_InitOrthoBaseChange2D(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("mtx_ortho_base_change_2d_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.0, -0.5, +2.0, +1.5, false, -2.75, -1.75, 2.75, 1.75, 1.0);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mGridSize = 1.0;
    illustration.mSquareSize = 0.25;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var origin = illustration.fLazyAdd2DPoint(0,0, false);
    var idx;

    var deg30 = illustration.fAdd1DPoint(Math.PI/6 ,false);
    var F   = illustration.fCreateRotation2DMatrix(deg30);        // we'll use F and f for the rotated basis
    var f1  = illustration.fAdd2DPoint(F.m00, F.m10);
    var f2  = illustration.fAdd2DPoint(F.m01, F.m11);
    var f1f = illustration.fAdd2DPoint(CONST_ONE, CONST_ZERO);
    var f2f = illustration.fAdd2DPoint(CONST_ZERO, CONST_ONE);
    var P   = illustration.fLazyAdd2DPoint(0.75, 0.5, false);
    var Q   = illustration.fLazyAdd2DPoint(0.75, 0.0, false);
    var R   = illustration.fLazyAdd2DPoint(0.00, 0.5, false);
    var FP  = illustration.fMultiplyMatrixByVector2D(F, P);
    var FQ  = illustration.fMultiplyMatrixByVector2D(F, Q);
    var FR  = illustration.fMultiplyMatrixByVector2D(F, R);

    var Pidx = illustration.fGet1DIndicesFrom2DPoint(FP);
    var PX   = illustration.fAdd2DPoint(Pidx.x, CONST_ZERO);
    var PY   = illustration.fAdd2DPoint(CONST_ZERO, Pidx.y);


    // animated red coord system
    var e1idx1 = illustration.fAdd2DLine(origin, f1f, RED_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fSetVisibilityBooleans(e1idx1, [true, false]);
    var e2idx1 = illustration.fAdd2DLine(origin, f2f, RED_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fSetVisibilityBooleans(e2idx1, [true, false]);

    var e1idx2 = illustration.fAdd2DLine(origin, f1, RED_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fSetVisibilityBooleans(e1idx2, [false, false, true]);
    var e2idx2 = illustration.fAdd2DLine(origin, f2, RED_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fSetVisibilityBooleans(e2idx2, [false, false, true]);

    var anim = illustration.fAddAnimatedLine(e1idx1, e1idx2, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim, [false, true, false]);
    anim = illustration.fAddAnimatedLine(e2idx1, e2idx2, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim, [false, true, false]);

    // animated dashed gray lines
    var line1  = illustration.fAdd2DLine(Q, P, "rgba(200,0,0,0.5)", 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(line1, [true, false]);
    var line2  = illustration.fAdd2DLine(R, P, "rgba(200,0,0,0.5)", 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(line2, [true, false]);

    var line1_2  = illustration.fAdd2DLine(FQ, FP, "rgba(200,0,0,0.5)", 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(line1_2, [false, false, true]);
    var line2_2  = illustration.fAdd2DLine(FR, FP, "rgba(200,0,0,0.5)", 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(line2_2, [false, false, true]);

    anim = illustration.fAddAnimatedLine(line1, line1_2, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim, [false, true, false]);
    anim = illustration.fAddAnimatedLine(line2, line2_2, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim, [false, true, false]);

    // animated basis vectors equations
    illustration.fAddComplexAnimated2DEquationAtVectorEndPoint(0,1,2, origin, f1f, origin, f1, 4, 1000, 1, 1.0, 1);
    illustration.fAddComplexAnimated2DEquationAtVectorEndPoint(3,4,5, origin, f2f, origin, f2, 4, 1000, 1, 1.0, 1);

    // add another coordinate system (green)
    line1 = illustration.fAdd2DLine(origin, f1f, GREEN_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fSetVisibilityBooleans(line1, [false, false, true]);
    line2 = illustration.fAdd2DLine(origin, f2f, GREEN_COLOR, 3, true, false, 0.0, 0.0);
    illustration.fSetVisibilityBooleans(line2, [false, false, true]);
    idx = illustration.fAdd2DPixelEquationAtVectorEndPoint(6, origin, f1f, 1.0);
    illustration.fSetVisibilityBooleans(idx, [false, false, true]);
    idx = illustration.fAdd2DPixelEquationAtVectorEndPoint(7, origin, f2f, 1.0);
    illustration.fSetVisibilityBooleans(idx, [false, false, true]);

    // add line green dashed lines
    line1  = illustration.fAdd2DLine(PX, FP, "rgba(0,150,0,0.5)", 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(line1, [false, false, false, true]);
    line2  = illustration.fAdd2DLine(FP, PY, "rgba(0,150,0,0.5)", 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(line2, [false, false, false, true]);

    // render animated circle showing the point which should be transformed from one basis to the next
    var p_1    = illustration.fAdd2DCirclePixelRadius(P, 8, 0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fSetVisibilityBooleans(p_1, [true, false]);
    var p_2    = illustration.fAdd2DCirclePixelRadius(FP, 8, 0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fSetVisibilityBooleans(p_2, [false, false, true]);
    anim = illustration.fAddAnimatedCircle(p_1, p_2, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim, [false, true, false]);
}
