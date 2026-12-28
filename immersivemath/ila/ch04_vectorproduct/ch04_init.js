///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2013 Jacob Str�m and Tomas Akenine-M�ller
///////////////////////////////////////////////////////////////////////////////////////////////
// init functions for this chapter...

//================================================================================
// The LAMBERT's LAW canvas
//================================================================================
function fCH4_InitLambertsLawCanvas(figure_number_string, video_link_string)
{
    const radius_factor_for_text = 1.15;
    const angleradius = 0.15;
    var canvas;
    var illustration;
    canvas = document.getElementById("lamberts_law_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.7, -0.35, 1.7, 1.25, false, -0.2, -0.2, 1.8, 1.3, 0.85);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);

    const radius = 1.0;
    const angle = Math.PI/5;
    const lightradius = 1.4;

    var origin          = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var normal          = illustration.fLazyAdd2DPoint(0.0, radius, false);
    var light           = illustration.fLazyAdd2DPoint(lightradius*Math.cos(angle), lightradius*Math.sin(angle), true);
    var lightvec        = illustration.fCreateNormalized2DVector(light);

    // add ground box
    var tl = illustration.fLazyAdd2DPoint(-0.5,  0.0);
    var tr = illustration.fLazyAdd2DPoint(+1.5,  0.0);
    var br = illustration.fLazyAdd2DPoint(+1.5, -0.25);
    var bl = illustration.fLazyAdd2DPoint(-0.5, -0.25);

    illustration.fAdd2DPolygon([tl,tr,br,bl], 1.0, BLACK_COLOR, "rgb(150,200,255)", true);

    // draw normal
    illustration.fAdd2DLine(origin, normal, BLACK_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAdd2DCirclePixelRadius(origin, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);

    // draw light vector
    illustration.fAdd2DLine(origin, lightvec, BLACK_COLOR, 1, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(lightvec, light, GRAY_COLOR, 1, false, true, 6.0, 3.0);

    illustration.fAddArc(origin, lightvec, normal, angleradius, ANGLE_COLOR, 1, false);
    illustration.fAdd2DCircle(light, 0.05, 1.0, BLACK_COLOR, "rgb(255,255,100)", true);

    illustration.fAdd2DEquationNoPopLine(0, origin, normal, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(1, origin, lightvec, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopRadius(2, origin, lightvec, normal, 0.15, 1.5);
}


//================================================================================
// The ORIENTATION 2D CIRCLES canvas
//================================================================================
function fCH4_InitOrientation2DCirclesCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("orientation2Dcircles_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.0, -0.6, 1.0, 0.5, false, -0.2, -0.2, 1.8, 1.3, 0.75);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    //illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);

    var O_l = illustration.fLazyAdd2DPoint(-0.5, 0.0, false);
    var O_r = illustration.fLazyAdd2DPoint(+0.5, 0.0, false);
    var zero_deg_l = illustration.fLazyAdd2DPoint(-0.1, 0.0, false);
    var zero_deg_r = illustration.fLazyAdd2DPoint( 0.9, 0.0, false);
    var thirty_deg_l = illustration.fLazyAdd2DPoint(-0.5 + 0.4*Math.cos(Math.PI/6), 0.0 + 0.4*Math.sin(Math.PI/6), false);
    var thirty_deg_r = illustration.fLazyAdd2DPoint(0.5 + 0.4*Math.cos(-Math.PI/6), 0.0 + 0.4*Math.sin(-Math.PI/6), false);

    var p1_r = illustration.fLazyAdd2DPoint(+0.105,   +0.08, false);
    var p2_r = illustration.fLazyAdd2DPoint(+0.075, -0.075,  false);
    var p3_r = illustration.fLazyAdd2DPoint(+0.135, -0.075,  false);

    var p1_l = illustration.fLazyAdd2DPoint(-0.105,   +0.075, false);
    var p2_l = illustration.fLazyAdd2DPoint(-0.075, -0.075,  false);
    var p3_l = illustration.fLazyAdd2DPoint(-0.135, -0.075,  false);

    var arrowhead_neg = illustration.fAdd2DPolygon([p1_r, p2_r, p3_r], 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fSetVisibilityBooleans(arrowhead_neg, [true, false]);

    var arrowhead_pos = illustration.fAdd2DPolygon([p1_l, p2_l, p3_l], 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fSetVisibilityBooleans(arrowhead_pos, [true, false]);

    var start_th = Math.PI/8;
    var stop_th = Math.PI/6;
    var sp1_l = illustration.fLazyAdd2DPoint(-0.50 + 0.4*Math.cos(stop_th), 0.0 + 0.4*Math.sin(stop_th) , false);
    var sp2_l = illustration.fLazyAdd2DPoint(-0.50 + 0.375*Math.cos(start_th), 0.0 + 0.375*Math.sin(start_th),  false);
    var sp3_l = illustration.fLazyAdd2DPoint(-0.50 + 0.425*Math.cos(start_th), 0.0 + 0.425*Math.sin(start_th),  false);

    var small_arrowhead_pos = illustration.fAdd2DPolygon([sp1_l, sp2_l, sp3_l], 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fSetVisibilityBooleans(small_arrowhead_pos, [false, true]);

    var sp1_r = illustration.fLazyAdd2DPoint(0.50 + 0.4*Math.cos(-stop_th), 0.0 + 0.4*Math.sin(-stop_th) , false);
    var sp2_r = illustration.fLazyAdd2DPoint(0.50 + 0.375*Math.cos(-start_th), 0.0 + 0.375*Math.sin(-start_th),  false);
    var sp3_r = illustration.fLazyAdd2DPoint(0.50 + 0.425*Math.cos(-start_th), 0.0 + 0.425*Math.sin(-start_th),  false);

    var small_arrowhead_neg = illustration.fAdd2DPolygon([sp1_r, sp2_r, sp3_r], 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fSetVisibilityBooleans(small_arrowhead_neg, [false, true]);


    illustration.fAdd2DCircle(O_l, 0.4, 1.0, BLACK_COLOR, "rgb(255,255,100)", false);
    illustration.fAdd2DCircle(O_r, 0.4, 1.0, BLACK_COLOR, "rgb(255,255,100)", false);
    illustration.fAdd2DCirclePixelRadius(O_l, 3, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(O_r, 3, 0.0, BLACK_COLOR, BLACK_COLOR, true);

    // Thick arc of arrow in second step left
    var middle_th = (Math.PI/6 + Math.PI/8)/2.0;
    var inside_tip_l = illustration.fLazyAdd2DPoint(-0.50 + 0.4*Math.cos(middle_th), 0.0 + 0.4*Math.sin(middle_th) , false);
    var angle_arc_l = illustration.fAddArc(O_l, zero_deg_l, inside_tip_l, 0.4, BLACK_COLOR, 5.0, true)
    illustration.fSetVisibilityBooleans(angle_arc_l, [false, true]);
    // Small angle arc in green 
    var small_angle_arc_l = illustration.fAddArc(O_l, zero_deg_l, sp1_l, 0.1, GREEN_COLOR, 1.0, true)
    illustration.fSetVisibilityBooleans(small_angle_arc_l, [false, true]);

    // Thick arc of arrow in second step right
    var inside_tip_r = illustration.fLazyAdd2DPoint(0.50 + 0.4*Math.cos(-middle_th), 0.0 + 0.4*Math.sin(-middle_th) , false);
    var angle_arc_r = illustration.fAddArc(O_r, zero_deg_r, inside_tip_r, 0.4, BLACK_COLOR, 5.0, true)
    illustration.fSetVisibilityBooleans(angle_arc_r, [false, true]);
    // Small angle arc in green 
    var small_angle_arc_r = illustration.fAddArc(O_r, zero_deg_r, sp1_r, 0.1, GREEN_COLOR, 1.0, true)
    illustration.fSetVisibilityBooleans(small_angle_arc_r, [false, true]);

    var radius_zero_l = illustration.fAdd2DLine(O_l, zero_deg_l, BLACK_COLOR, 1.0, false, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(radius_zero_l, [false, true]);
    var radius_zero_r = illustration.fAdd2DLine(O_r, zero_deg_r, BLACK_COLOR, 1.0, false, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(radius_zero_r, [false, true]);
    var radius_thirty_l = illustration.fAdd2DLine(O_l, thirty_deg_l, BLACK_COLOR, 1.0, false, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(radius_thirty_l, [false, true]);
    var radius_thirty_r = illustration.fAdd2DLine(O_r, thirty_deg_r, BLACK_COLOR, 1.0, false, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(radius_thirty_r, [false, true]);

    var text_left_pos = illustration.fLazyAdd2DPoint(-0.5, -0.42);
    var text_pos_ori = illustration.fAddText(text_left_pos, text_left_pos, BLACK_COLOR, ["正定向"], 2, "center", "top");
    illustration.fSetVisibilityBooleans(text_pos_ori, [true, false]);
    var text_pos_angle = illustration.fAddText(text_left_pos, text_left_pos, BLACK_COLOR, ["正角"], 2, "center", "top");
    illustration.fSetVisibilityBooleans(text_pos_angle, [false, true]);

    var text_right_pos = illustration.fLazyAdd2DPoint(+0.5, -0.42);
    var text_neg_ori = illustration.fAddText(text_right_pos, text_right_pos, BLACK_COLOR, ["负定向"], 2, "center", "top");
    illustration.fSetVisibilityBooleans(text_neg_ori, [true, false]);
    var text_neg_angle = illustration.fAddText(text_right_pos, text_right_pos, BLACK_COLOR, ["负角"], 2, "center", "top");
    illustration.fSetVisibilityBooleans(text_neg_angle, [false, true]);

}

//================================================================================
// The ORIENTATION 2D VECTORS canvas
//================================================================================
function fCH4_InitOrientation2DVectorsCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("orientation2Dvectors_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.25, -0.2, 1.75, 0.9, false, -0.2, -0.2, 1.8, 1.3, 0.75);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var one  = illustration.fAdd1DPoint(1.0, false);
    var dy   = illustration.fAdd1DPoint(-0.1, false);
    var cx   = illustration.fAdd1DPoint(0.75, false);
    var dx   = illustration.fAdd1DPoint(100.0, false);               // big movement in X, to move text outside canvas (so we will not see it!)
    var O    = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var ux   = illustration.fAdd1DPoint(1.15, true);
    var uy   = illustration.fAdd1DPoint(0.2, true);
    var U    = illustration.fAdd2DPoint(ux, uy);
    var vx   = illustration.fAdd1DPoint(0.75, true);
    var vy   = illustration.fAdd1DPoint(0.75, true);
    var V    = illustration.fAdd2DPoint(vx, vy);

    // compute the z-component of the vector product: U x V
    var ux_vy   = illustration.fAddFunctionOfTwo1DPoints(ux, vy, SAM_FUNC_MUL, false);
    var uy_vx   = illustration.fAddFunctionOfTwo1DPoints(uy, vx, SAM_FUNC_MUL, false);
    var cross_z = illustration.fAddFunctionOfTwo1DPoints(ux_vy, uy_vx, SAM_FUNC_SUB, false);

    // compute an X-offset based on whether cross_z is positive, and offset the text "positive orientation" so that it lands outside the canvas
    // when it should say "negative orientation" etc....
    var is_positive = illustration.fAddFunctionOfTwo1DPoints(cross_z, cross_z, SAM_FUNC_BOOLEAN_IS_POSITIVE, false);
    var is_negative = illustration.fAddFunctionOfTwo1DPoints(one, is_positive, SAM_FUNC_SUB, false);
    var dx_positive = illustration.fAddFunctionOfTwo1DPoints(is_positive, dx, SAM_FUNC_MUL, false);
    var dx_negative = illustration.fAddFunctionOfTwo1DPoints(is_negative, dx, SAM_FUNC_MUL, false);
    var cx_positive = illustration.fAddFunctionOfTwo1DPoints(dx_positive, cx, SAM_FUNC_ADD, false);
    var cx_negative = illustration.fAddFunctionOfTwo1DPoints(dx_negative, cx, SAM_FUNC_ADD, false);

    illustration.fAdd2DCirclePixelRadius(O, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd2DLine(O, U, BLACK_COLOR, 2.0, true, false, 6.0, 3.0);
    illustration.fAdd2DLine(O, V, BLACK_COLOR, 2.0, true, false, 6.0, 3.0);

    var text_pos;
    text_pos = illustration.fCreateTextOffsetPoints(O, U, 1.0, 4);
    illustration.fAddPixelEquation(text_pos.mean2D_idx, text_pos.quad2D_idx, zero_offset, 0, "central_to_text_point", "central_to_text_point");
    text_pos = illustration.fCreateTextOffsetPoints(O, V, 1.0, 4);
    illustration.fAddPixelEquation(text_pos.mean2D_idx, text_pos.quad2D_idx, zero_offset, 1, "central_to_text_point", "central_to_text_point");

    text_pos = illustration.fAdd2DPoint(cx_negative, dy);
    illustration.fAddText(text_pos, text_pos, "rgb(0,150,0)", ["正定向"], 2, "center", "bottom");
    text_pos = illustration.fAdd2DPoint(cx_positive, dy);
    illustration.fAddText(text_pos, text_pos, "rgb(200,0,0)", ["负定向"], 2, "center", "bottom");
}

//================================================================================
// The ORIENTATION IN 3D canvas
//================================================================================
function fCH4_InitOrientationIn3DCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("orientation_in_3D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.5, -0.5, 1.5, 0.5, false, -1.5, -0.5, 1.5, 0.5, 0.95);   // coord space etc.
    illustration.fSetupCameras([
        new SamCameraObj(canvas,new Vec3(0, 1.75, 4.5), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.25, 0.0), 2.0)
        ]);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    //illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0.0, 0.0, false);

    var minX = -0.75;
    var posX = +0.75;
    var p1_idx = illustration.fLazyAdd3DPoint(-2.5, 0.0, -1.5, false);
    var p2_idx = illustration.fLazyAdd3DPoint(+2.5, 0.0, -1.5, false);
    var p3_idx = illustration.fLazyAdd3DPoint(+2.5, 0.0, +1.5, false);
    var p4_idx = illustration.fLazyAdd3DPoint(-2.5, 0.0, +1.5, false);

    var Or = illustration.fLazyAdd3DPoint(posX, 0.0, 0.0);
    var Ol = illustration.fLazyAdd3DPoint(minX, 0.0, 0.0);

    var Xr = illustration.fLazyAdd3DPoint(1.0+posX, 0.0, 0.0);
    var Yr = illustration.fLazyAdd3DPoint(posX, 1.0, 0.0);
    var Zr = illustration.fLazyAdd3DPoint(posX, 0.0, 1.0);
    var Xaxisr = illustration.fLazyAdd3DPoint(1.0, 0.0, 0.0);
    var Yaxis = illustration.fLazyAdd3DPoint(0.0, 1.0, 0.0);
    var Xaxisl = illustration.fLazyAdd3DPoint(-1.0, 0.0, 0.0);

    var Xl = illustration.fLazyAdd3DPoint(-1.0+minX, 0.0, 0.0);
    var Yl = illustration.fLazyAdd3DPoint(minX, 1.0, 0.0);
    var Zl = illustration.fLazyAdd3DPoint(minX, 0.0, 1.0);

    illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 3.0, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);

    illustration.fAdd3DCirclePixelRadius(Or, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd3DCirclePixelRadius(Ol, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd3DLine(Or, Xr, BLACK_COLOR, 3.0, true, false, 1.0, 0.0);
    illustration.fAdd3DLine(Or, Yr, BLACK_COLOR, 3.0, true, false, 1.0, 0.0);
    illustration.fAdd3DLine(Or, Zr, BLACK_COLOR, 3.0, true, false, 1.0, 0.0);

    illustration.fAdd3DLine(Ol, Xl, BLACK_COLOR, 3.0, true, false, 1.0, 0.0);
    illustration.fAdd3DLine(Ol, Yl, BLACK_COLOR, 3.0, true, false, 1.0, 0.0);
    illustration.fAdd3DLine(Ol, Zl, BLACK_COLOR, 3.0, true, false, 1.0, 0.0);

    illustration.fAdd3DPixelEquationAtVectorEndPoint(0, Or, Xr, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(1, Or, Yr, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(2, Or, Zr, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(3, Ol, Xl, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(4, Ol, Yl, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(5, Ol, Zl, 1.0);

    const radius = 0.2;
    illustration.fAdd3DCircle(Or, Xaxisr, Yaxis,radius, 0, 0.5*Math.PI, ANGLE_COLOR, 1, false, 20);
    illustration.fAdd3DCircle(Ol, Xaxisl, Yaxis,radius, 0, 0.5*Math.PI, ANGLE_COLOR, 1, false, 20);
    // fix some arrows for the quarter circles
    const arrow_len = 0.1;
    var arrR1 = illustration.fLazyAdd3DPoint(posX, radius, 0.0);
    var arrR2 = illustration.fLazyAdd3DPoint(posX+arrow_len, radius+arrow_len*0.00, 0.0);
    var arrR3 = illustration.fLazyAdd3DPoint(posX+arrow_len, radius-arrow_len*0.5, 0.0);
    illustration.fAdd3DPolygon([arrR1, arrR2, arrR3], 0, BLACK_COLOR, ANGLE_COLOR, true);
    var arrR4 = illustration.fLazyAdd3DPoint(minX, radius, 0.0);
    var arrR5 = illustration.fLazyAdd3DPoint(minX-arrow_len, radius+arrow_len*0.00, 0.0);
    var arrR6 = illustration.fLazyAdd3DPoint(minX-arrow_len, radius-arrow_len*0.5, 0.0);
    illustration.fAdd3DPolygon([arrR4, arrR5, arrR6], 0, BLACK_COLOR, ANGLE_COLOR, true);
}

//================================================================================
// The RIGHTHAND canvas
//================================================================================
function fCH4_InitRightHandCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("righthand_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.0, -1.0, 1.0, 1.0, false, -1.5, -0.5, 1.5, 0.5, 0.9);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    //illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var img_origin = illustration.fLazyAdd2DPoint(-1.0, 1.0, false);
    illustration.fAddImage("righthand_gray.jpg", img_origin, 1.0, 1.0);

    var zero_offset = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var O = illustration.fLazyAdd2DPoint(+0.5, -0.1, false);
    var X = illustration.fLazyAdd2DPoint(+0.75, +0.8, false);
    var Y = illustration.fLazyAdd2DPoint(-0.33, +0.8, false);
    var Z = illustration.fLazyAdd2DPoint(-0.8, +0.2, false);
    illustration.fAdd2DCirclePixelRadius(O, 6, 0.0, WHITE_COLOR, WHITE_COLOR, true);
    illustration.fAdd2DLine(O, X, WHITE_COLOR, 3, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(O, Y, WHITE_COLOR, 3, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(O, Z, WHITE_COLOR, 3, true, false, 1.0, 0.0);

    var text_pos;
    text_pos = illustration.fCreateTextOffsetPoints(O, X, 1.0, 4);
    illustration.fAddPixelEquation(text_pos.mean2D_idx, text_pos.quad2D_idx, zero_offset, 0, "central_to_text_point", "central_to_text_point");
    text_pos = illustration.fCreateTextOffsetPoints(O, Y, 1.0, 4);
    illustration.fAddPixelEquation(text_pos.mean2D_idx, text_pos.quad2D_idx, zero_offset, 1, "central_to_text_point", "central_to_text_point");
    text_pos = illustration.fCreateTextOffsetPoints(O, Z, 1.0, 4);
    illustration.fAddPixelEquation(text_pos.mean2D_idx, text_pos.quad2D_idx, zero_offset, 2, "central_to_text_point", "central_to_text_point");
}

//================================================================================
// The PARALLELOGRAM AREA canvas
//================================================================================
function fCH3_InitParallelogramAreaCanvas(figure_number_string, video_link_string)
{
    const radius = 0.15;
    const right_angle_radius = 0.075;
    const radius_factor_for_text = 1.5;
    var canvas;
    var illustration;
    canvas = document.getElementById("parallelogram_area_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.1, -0.25, 1.8, 0.9, false, -0.2, -0.2, 1.8, 1.3, 0.8);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var O     = illustration.fLazyAdd2DPoint(0.0, 0.0, false);

    var ux    = illustration.fAdd1DPoint(1.1, true);
    var uy    = illustration.fAdd1DPoint(0.0, true);
    var vx    = illustration.fAdd1DPoint(0.55, true);
    var vy    = illustration.fAdd1DPoint(0.7, true);
    var U     = illustration.fAdd2DPoint(ux, uy);
    var V     = illustration.fAdd2DPoint(vx, vy);
    var UV    = illustration.fAdd2DVectors(U, V, false);
    var P     = illustration.fCreate2DProjection(V, U); // project V onto U

    illustration.fAdd2DPolygon([O,U,UV,V], 0.0, BLACK_COLOR, "rgb(200,230,255)", true);
    illustration.fAdd2DLine(O, U, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(O, V, BLACK_COLOR, 2, true, false, 1.0, 0.0);

    illustration.fCreateRightAngleLines(P,V,U, right_angle_radius, ANGLE_COLOR, 1);
    illustration.fAdd2DLine(O, U, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(O, V, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAddArc(O, U, V, radius, ANGLE_COLOR, 1, false);
    illustration.fAdd2DLine(U, UV, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(V, UV, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(P,  V, GRAY_COLOR, 2, false, true, 6.0, 3.0);

    illustration.fAdd2DPixelEquationAtVectorEndPoint(0, O, U, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, O, V, 1.0);

    illustration.fAdd2DEquationNoPopLine(2, O, U, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(3, V, O, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(4, P, V, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopRadius(5, O, U, V, radius, radius_factor_for_text);
}

//================================================================================
// The INTERACTIVE VECTOR PRODUCT canvas
//================================================================================
function fCH4_InitInteractiveVectorProductCanvas(figure_number_string, video_link_string)
{
    const radius = 0.15;
    var canvas;
    var illustration;
    canvas = document.getElementById("interactive_vectorproduct_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.44, -0.3, +0.375, +0.175, false, -1.75, -1.40, 1.75, 1.5, 1.2);   // coord space etc.
    var camera = new SamCameraObj(canvas,new Vec3(2.5, 1.75, 5.2), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.5, 0.0), 1.0);
    illustration.fSetupCameras([camera]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0.0, 0.0, false);

    var O =   illustration.fLazyAdd3DPoint(0.0, 0.0, 0.0, false);
    var u_x = illustration.fAdd1DPoint( 0.0, true);
    var u_y = illustration.fAdd1DPoint( 0.0, true);
    var u_z = illustration.fAdd1DPoint(+1.0, true);
    var v_x = illustration.fAdd1DPoint(+1.0, true);
    var v_y = illustration.fAdd1DPoint( 0.0, true);
    var v_z = illustration.fAdd1DPoint( 0.0, true);
    var U   = illustration.fAdd3DPoint(u_x, u_y, u_z);
    var V   = illustration.fAdd3DPoint(v_x, v_y, v_z);

    var UxV = illustration.fCreateVectorProduct3DVector(U, V);
    var UxV_components = illustration.fGet1DIndicesFrom3DPoint(UxV);

    var U_len   = illustration.fCreateLengthOf3DVector(u_x, u_y, u_z);
    var V_len   = illustration.fCreateLengthOf3DVector(v_x, v_y, v_z);
    var UxV_len = illustration.fCreateLengthOf3DVector(UxV_components.x, UxV_components.y, UxV_components.z);

    var U_len_V_len = illustration.fAddFunctionOfTwo1DPoints(U_len, V_len, SAM_FUNC_MUL, false);
    var sinUV       = illustration.fAddFunctionOfTwo1DPoints(UxV_len, U_len_V_len, SAM_FUNC_DIV, false);

    // return 1 if y is positive, otherwise 0
    var y_positive = illustration.fAddFunctionOfTwo1DPoints(UxV_components.y, UxV_components.y, SAM_FUNC_BOOLEAN_IS_POSITIVE, false);
    var one        = illustration.fAdd1DPoint(+1.0, false);
    var y_negative = illustration.fAddFunctionOfTwo1DPoints(one, y_positive, SAM_FUNC_SUB, false);

    // multiply U x V with 1 if y positive, otherwise, multiply with 0
    var u_xp = illustration.fAddFunctionOfTwo1DPoints(UxV_components.x, y_positive, SAM_FUNC_MUL, false);
    var u_yp = illustration.fAddFunctionOfTwo1DPoints(UxV_components.y, y_positive, SAM_FUNC_MUL, false);
    var u_zp = illustration.fAddFunctionOfTwo1DPoints(UxV_components.z, y_positive, SAM_FUNC_MUL, false);
    var UxV_pos   = illustration.fAdd3DPoint(u_xp, u_yp, u_zp);

    // multiply U x V with 1 if y positive, otherwise, multiply with 0
    var u_xn = illustration.fAddFunctionOfTwo1DPoints(UxV_components.x, y_negative, SAM_FUNC_MUL, false);
    var u_yn = illustration.fAddFunctionOfTwo1DPoints(UxV_components.y, y_negative, SAM_FUNC_MUL, false);
    var u_zn = illustration.fAddFunctionOfTwo1DPoints(UxV_components.z, y_negative, SAM_FUNC_MUL, false);
    var UxV_neg   = illustration.fAdd3DPoint(u_xn, u_yn, u_zn);

    var U_plus_V =  illustration.fAdd3DVectors(U, V, false);

    var p1_idx = illustration.fLazyAdd3DPoint(-1.5, 0.0, -1.5, false);
    var p2_idx = illustration.fLazyAdd3DPoint(+1.5, 0.0, -1.5, false);
    var p3_idx = illustration.fLazyAdd3DPoint(+1.5, 0.0, +1.5, false);
    var p4_idx = illustration.fLazyAdd3DPoint(-1.5, 0.0, +1.5, false);

    illustration.fAdd3DLine(O, UxV_neg, "rgb(0,0,200)", 3, true, false, 6.0, 3.0);

    // draw ground plane
    illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 3.0, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);
    illustration.fAdd3DPolygon([O,U,U_plus_V,V], 0, BLACK_COLOR, "rgba(255,255,230,0.75)", true);

    // draw right angle notation
    illustration.fCreateRightAngle3DLines(O, U, UxV, radius, ANGLE_COLOR, 1);
    illustration.fCreateRightAngle3DLines(O, V, UxV, radius, ANGLE_COLOR, 1);

    // draw vectors
    illustration.fAdd3DLine(O, U,   "rgb(200,0,0)", 2, true, false, 6.0, 3.0);
    illustration.fAdd3DLine(O, V,   "rgb(0,200,0)", 2, true, false, 6.0, 3.0);
    illustration.fAdd3DLine(O, UxV_pos, "rgb(0,0,200)", 3, true, false, 6.0, 3.0);

    illustration.fAdd3DCirclePixelRadius(O, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);

    illustration.fAdd3DPixelEquationAtVectorEndPoint(0, O, U, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(1, O, V, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(2, O, UxV, 1.0);

    var xpos = illustration.fAdd1DPoint(-0.25, false);

    var ulen_y = illustration.fAdd1DPoint(0.1, false);
    illustration.fAdd2DEquationPlusUpdatable(xpos, ulen_y, 0.0, 3, U_len, 2);

    var vlen_y = illustration.fAdd1DPoint(0.06, false);
    illustration.fAdd2DEquationPlusUpdatable(xpos, vlen_y, 0.0, 4, V_len, 2);

    var sin_y = illustration.fAdd1DPoint(0.02, false);
    illustration.fAdd2DEquationPlusUpdatable(xpos, sin_y, 0.0, 5, sinUV, 2);

    var low  = illustration.fAdd1DPoint(-0.22, false);
    illustration.fAdd2DEquationPlusUpdatable(xpos, low, 0.0, 6, UxV_len, 2);
}

//================================================================================
// The VECTOR PRODUCT INSIGHT canvas
//================================================================================
function fCH4_InitVectorProductInsightCanvas(figure_number_string, video_link_string)
{
    const radius = 0.10;
    var canvas;
    var illustration;
    canvas = document.getElementById("vectorproduct_insight_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.4, -0.3, +0.4, +0.3, false, -1.75, -1.40, 1.75, 1.5, 1.3);   // coord space etc.
    var camera = new SamCameraObj(canvas,new Vec3(-3.9, 0, 1.7), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0);
    illustration.fSetupCameras([camera]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var zero  = illustration.fAdd1DPoint( 0.0, false);
    var O     = illustration.fLazyAdd3DPoint(0.0, 0.0, 0.0, false);
    var u_x   = illustration.fAdd1DPoint( 0.0, false);
    var u_y   = illustration.fAdd1DPoint( 0.0, false);
    var u_z   = illustration.fAdd1DPoint(+1.0, false);
    var minY  = illustration.fLazyAdd3DPoint(0.0, -1.0, 0.0);
    var v_x   = illustration.fAdd1DPoint(-0.5, true);
    var v_y   = illustration.fAdd1DPoint( 0.5, true);
    var v_z   = illustration.fAdd1DPoint( 0.8, true);
    var U     = illustration.fAdd3DPoint(u_x, u_y, u_z);
    var V     = illustration.fAdd3DPoint(v_x, v_y, v_z);
    var Vproj = illustration.fAdd3DPoint(v_x, v_y, zero);
    var VprojU = illustration.fAdd3DPoint(zero, zero, v_z);

    var UxV = illustration.fCreateVectorProduct3DVector(U, V);

    var p1_idx = illustration.fLazyAdd3DPoint(-1.25, -1.25, 0.0, false);
    var p2_idx = illustration.fLazyAdd3DPoint(+1.25, -1.25, 0.0, false);
    var p3_idx = illustration.fLazyAdd3DPoint(+1.25, +1.25, 0.0, false);
    var p4_idx = illustration.fLazyAdd3DPoint(-1.25, +1.25, 0.0, false);

    // draw ground plane
    illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 3.0, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);

    // draw right angle notation
    illustration.fCreateRightAngle3DLines(O, U, minY, radius, ANGLE_COLOR, 1);

    // draw vectors
    illustration.fAdd3DLine(O, U,   "rgb(200,0,0)", 2, true, false, 6.0, 3.0);
    var Vvec = illustration.fAdd3DLine(O, V,   "rgb(0,200,0)", 2, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(Vvec, [false, true]);
    var Vprojvec = illustration.fAdd3DLine(Vproj, V, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(Vprojvec, [false, false, true]);
    var Vprojvec2 = illustration.fAdd3DLine(O, Vproj, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(Vprojvec2, [false, false, true]);
    var circ1 = illustration.fAdd3DCirclePixelRadius(Vproj, 6, 0.0, BLACK_COLOR, "rgb(0,200,0)", true);
    illustration.fSetVisibilityBooleans(circ1, [false, false, true]);
    // adding this once more, but now with arrow
    Vprojvec2 = illustration.fAdd3DLine(O, Vproj, "rgb(0,150,0)", 2, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(Vprojvec2, [false, false, false, true]);

    var extraline= illustration.fAdd3DLine(VprojU, V, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(extraline, [false, false, true]);


    var UxVvec = illustration.fAdd3DLine(O, UxV, "rgb(0,0,200)", 2, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(UxVvec, [false, false, false, false, true]);

    var rightlines = illustration.fCreateRightAngle3DLines(Vproj, O, V, radius, ANGLE_COLOR, 1);
    illustration.fSetVisibilityBooleans(rightlines.line1, [false, false, true]);
    illustration.fSetVisibilityBooleans(rightlines.line2, [false, false, true]);
    illustration.fSetVisibilityBooleans(rightlines.line3, [false, false, true]);
    illustration.fSetVisibilityBooleans(rightlines.line4, [false, false, true]);

    rightlines = illustration.fCreateRightAngle3DLines(VprojU, O, V, radius, ANGLE_COLOR, 1);
    illustration.fSetVisibilityBooleans(rightlines.line1, [false, false, true]);
    illustration.fSetVisibilityBooleans(rightlines.line2, [false, false, true]);
    illustration.fSetVisibilityBooleans(rightlines.line3, [false, false, true]);
    illustration.fSetVisibilityBooleans(rightlines.line4, [false, false, true]);

    rightlines = illustration.fCreateRightAngle3DLines(O, Vproj, UxV, 1.3*radius, ANGLE_COLOR, 1);
    illustration.fSetVisibilityBooleans(rightlines.line1, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(rightlines.line2, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(rightlines.line3, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(rightlines.line4, [false, false, false, false, true]);

    illustration.fAdd3DCirclePixelRadius(O, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);

    illustration.fAdd3DPixelEquationAtVectorEndPoint(0, O, U, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(1, O, V, 1.0, [false, true]);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(2, O, UxV, 1.0, [false, false, false, false, true]);
    illustration.fAdd3DEquationNoPopLine(3, VprojU, V, 0.5, 1.0, [false, false, true]);
}

//================================================================================
// The ORTHONORMAL BASIS canvas
//================================================================================
function fCH4_InitOrthonormalBasisCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("orthonormal_basis_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.5, -0.75, 1.5, 1.0, false, -1.5, -0.5, 1.5, 0.5, 0.75);   // coord space etc.
    var camera = new SamCameraObj(canvas,new Vec3(3.0, 2.0, 3.5), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, -0.2, 0.0), 3.0);
    illustration.fSetupCameras([ camera ]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);
    camera.fSetLimitY(0.3, 5.0);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0.0, 0.0, false);

    var p1_idx = illustration.fLazyAdd3DPoint(-1.5, 0.0, -1.5, false);
    var p2_idx = illustration.fLazyAdd3DPoint(+1.5, 0.0, -1.5, false);
    var p3_idx = illustration.fLazyAdd3DPoint(+1.5, 0.0, +1.5, false);
    var p4_idx = illustration.fLazyAdd3DPoint(-1.5, 0.0, +1.5, false);

    var O = illustration.fLazyAdd3DPoint(0.0, 0.0, 0.0, false);
    var X = illustration.fLazyAdd3DPoint(1.0, 0.0, 0.0, false);
    var Y = illustration.fLazyAdd3DPoint(0.0, 1.0, 0.0, false);
    var Z = illustration.fLazyAdd3DPoint(0.0, 0.0, 1.0, false);

    illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 3.0, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);

    const radius = 0.25;
    illustration.fCreateRightAngle3DLines(O, X, Y, radius, ANGLE_COLOR, 1);
    illustration.fCreateRightAngle3DLines(O, Y, Z, radius, ANGLE_COLOR, 1);
    illustration.fCreateRightAngle3DLines(O, Z, X, radius, ANGLE_COLOR, 1);

    illustration.fAdd3DLine(O, X, "rgb(200,0,0)", 3.0, true, false, 1.0, 0.0);
    illustration.fAdd3DLine(O, Y, "rgb(0,200,0)", 3.0, true, false, 1.0, 0.0);
    illustration.fAdd3DLine(O, Z, "rgb(0,0,200)", 3.0, true, false, 1.0, 0.0);

    illustration.fAdd3DPixelEquationAtVectorEndPoint(0, O, X, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(1, O, Y, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(2, O, Z, 1.0);
    illustration.fAdd3DCirclePixelRadius(O, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);
}


//================================================================================
// The CROSS VECTOR PRODUCT canvas
//================================================================================
function fCH4_InitCrossVectorProduct(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("cross_vector_product_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.6, -0.4, 1.6, 1.0, false, -0.2, -0.2, 1.8, 1.3, 1.0);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();      // no interaction on this one
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var zero = illustration.fAdd1DPoint(0.0, true);
    var half = illustration.fAdd1DPoint(0.5, true);
    var O    = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var ux   = illustration.fAdd1DPoint(0.3, true);
    var uy   = illustration.fAdd1DPoint(0.6, true);
    var vx   = illustration.fAdd1DPoint(0.8, true);
    var vy   = illustration.fAdd1DPoint(0.0, true);
    var ux_plus_vx = illustration.fAddFunctionOfTwo1DPoints(ux, vx, SAM_FUNC_ADD, false);
    var uy_plus_vy = illustration.fAddFunctionOfTwo1DPoints(uy, vy, SAM_FUNC_ADD, false);
    var ux_minus_vx = illustration.fAddFunctionOfTwo1DPoints(ux, vx, SAM_FUNC_SUB, false);
    var uy_minus_vy = illustration.fAddFunctionOfTwo1DPoints(uy, vy, SAM_FUNC_SUB, false);

    var half_ux_minus_vx = illustration.fAddFunctionOfTwo1DPoints(ux_minus_vx, half, SAM_FUNC_MUL, false);
    var half_uy_minus_vy = illustration.fAddFunctionOfTwo1DPoints(uy_minus_vy, half, SAM_FUNC_MUL, false);
    var nhalf_ux_minus_vx = illustration.fAddFunctionOfTwo1DPoints(zero, half_ux_minus_vx, SAM_FUNC_SUB, false);
    var nhalf_uy_minus_vy = illustration.fAddFunctionOfTwo1DPoints(zero, half_uy_minus_vy, SAM_FUNC_SUB, false);
    var p2_x = illustration.fAddFunctionOfTwo1DPoints(nhalf_ux_minus_vx, ux_plus_vx, SAM_FUNC_ADD, false);
    var p2_y = illustration.fAddFunctionOfTwo1DPoints(nhalf_uy_minus_vy, uy_plus_vy, SAM_FUNC_ADD, false);

    var p3_x = illustration.fAddFunctionOfTwo1DPoints(p2_x, ux_minus_vx, SAM_FUNC_ADD, false);
    var p3_y = illustration.fAddFunctionOfTwo1DPoints(p2_y, uy_minus_vy, SAM_FUNC_ADD, false);

    var U               = illustration.fAdd2DPoint(ux, uy);
    var V               = illustration.fAdd2DPoint(vx, vy);
    var U_plus_V        = illustration.fAdd2DPoint(ux_plus_vx, uy_plus_vy);
    //var U_minus_V       = illustration.fAdd2DPoint(ux_minus_vx, uy_minus_vy);
    var P4              = illustration.fAdd2DPoint(half_ux_minus_vx, half_uy_minus_vy);
    var P1              = illustration.fAdd2DPoint(nhalf_ux_minus_vx, nhalf_uy_minus_vy);
    var P2              = illustration.fAdd2DPoint(p2_x, p2_y);
    var P3              = illustration.fAdd2DPoint(p3_x, p3_y);

    var UV_poly = illustration.fAdd2DPolygon([O,V,U_plus_V,U], 0.0, BLACK_COLOR, "rgb(230,255,230)", true);
    illustration.fSetVisibilityBooleans(UV_poly, [false, false, true]);

    var tri1 = illustration.fAdd2DPolygon([P1,V,O],        0.0, BLACK_COLOR, "rgb(200,255,255)", true);
    var tri2 = illustration.fAdd2DPolygon([V,P2,U_plus_V], 0.0, BLACK_COLOR, "rgb(200,255,255)", true);
    var tri3 = illustration.fAdd2DPolygon([U_plus_V,P3,U], 0.0, BLACK_COLOR, "rgb(200,255,255)", true);
    var tri4 = illustration.fAdd2DPolygon([U,P4,O],        0.0, BLACK_COLOR, "rgb(200,255,255)", true);
    illustration.fSetVisibilityBooleans(tri1, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(tri2, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(tri3, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(tri4, [false, false, false, false, true]);

    illustration.fAdd2DLine(O, U, "rgb(0,200,0)", 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(O, V, "rgb(200,0,0)", 2, true, false, 1.0, 0.0);
    var U_plus_V_vec  = illustration.fAdd2DLine(O, U_plus_V, "rgb(0,0,200)", 2, true, false, 1.0, 0.0);
    var U_minus_V_vec = illustration.fAdd2DLine(U, V, "rgb(0,0,200)", 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(U_plus_V_vec, [false,true]);
    illustration.fSetVisibilityBooleans(U_minus_V_vec, [false,true]);

    var U_support1 = illustration.fAdd2DLine(U, U_plus_V, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    var V_support1 = illustration.fAdd2DLine(V, U_plus_V, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(V_support1, [false, false, true]);
    illustration.fSetVisibilityBooleans(U_support1, [false, false, true]);

    var U_minus_V_trans1 = illustration.fAdd2DLine(P4, P1, "rgb(0,0,200)", 2, true, false, 6.0, 3.0);
    var U_plus_V_trans1  = illustration.fAdd2DLine(P1, P2, "rgb(0,0,200)", 2, true, false, 6.0, 3.0);
    var U_minus_V_support1 = illustration.fAdd2DLine(P3, P2, "rgb(150,150,255)", 2, true, false, 6.0, 3.0);
    var U_plus_V_support1  = illustration.fAdd2DLine(P4, P3, "rgb(150,150,255)", 2, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(U_minus_V_trans1, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(U_plus_V_trans1, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(U_minus_V_support1, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(U_plus_V_support1, [false, false, false, false, true]);

    illustration.fAdd2DCirclePixelRadius(O, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    var circle_P1 = illustration.fAdd2DCirclePixelRadius(P1, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fSetVisibilityBooleans(circle_P1, [false, false, false, true]);

    var anim_line1 = illustration.fAddAnimatedLine(U_minus_V_vec, U_minus_V_trans1,   1500, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    var anim_line2 = illustration.fAddAnimatedLine(U_minus_V_vec, U_minus_V_support1, 1500, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    var anim_line3 = illustration.fAddAnimatedLine(U_plus_V_vec,  U_plus_V_trans1,    1500, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    var anim_line4 = illustration.fAddAnimatedLine(U_plus_V_vec,  U_plus_V_support1,  1500, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line1, [false, false, false, true, false]);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line2, [false, false, false, true, false]);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line3, [false, false, false, true, false]);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line4, [false, false, false, true, false]);

    // set up LaTeX formulae
    illustration.fAdd2DEquationNoPopLine(0, O, V, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(1, U, O, 0.5, 1.0);
    var obj = illustration.fAdd2DEquationNoPopLine(2, O, U_plus_V, 0.75, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd2DEquationNoPopLine(3, V, U, 0.7, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd2DEquationNoPopLine(4, P1, P2, 0.7, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
    obj = illustration.fAdd2DEquationNoPopLine(5, P4, P1, 0.7, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
}

//================================================================================
// The PARALLELEPIPED canvas
//================================================================================
function fCH4_InitParallelepipedCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("parallelepiped_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.2, -0.75, 1.2, 1.0, false, -1.5, -0.5, 1.5, 0.5, 0.95);   // coord space etc.
    var camera = new SamCameraObj(canvas,new Vec3(0.8, 3.0, 5.0), new Vec3(0.0, 1.0, 0.0), new Vec3(0.8, 0.2, -0.6), 5.0);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);
    camera.fSetLimitY(0.3,5);
    illustration.fSetupCameras([camera]);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var U      = illustration.fLazyAdd3DPoint(1.1, 0.0, 0.0, true);
    var V      = illustration.fLazyAdd3DPoint(0.6, 0.0, -1.25, true);
    var W      = illustration.fLazyAdd3DPoint(0.25, 0.5, -0.5, true);
    var O      = illustration.fLazyAdd3DPoint(0, 0, 0, false);
    var UplusV = illustration.fAdd3DVectors(U,V, false);

    var UxV = illustration.fCreateVectorProduct3DVector(U, V);
    var UxV_components = illustration.fGet1DIndicesFrom3DPoint(UxV);
    var UxV_offset = illustration.fAdd3DPoint(UxV_components.x, UxV_components.y, UxV_components.z);

    var p1_idx = illustration.fLazyAdd3DPoint(-1.15+0.8, 0.0, -1.15-0.6, false);
    var p2_idx = illustration.fLazyAdd3DPoint(+1.15+0.8, 0.0, -1.15-0.6, false);
    var p3_idx = illustration.fLazyAdd3DPoint(+1.15+0.8, 0.0, +1.15-0.6, false);
    var p4_idx = illustration.fLazyAdd3DPoint(-1.15+0.8, 0.0, +1.15-0.6, false);
    illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 3.0, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);

    // top parallelogram
    var t2 = illustration.fAdd3DVectors(U, W, false);
    var t3 = illustration.fAdd3DVectors(V, W, false);
    var t4 = illustration.fAdd3DVectors(UplusV, W, false);

    // draw bottom parallelogram
    illustration.fAdd3DPolygon([O, U, UplusV, V], 0, BLACK_COLOR, "rgba(255,255,220,0.85)", true);
    illustration.fAdd3DLine(O, U, "rgb(200,0,0)", 3.0, true, false, 1.0, 0.0);
    illustration.fAdd3DLine(O, V, "rgb(0,200,0)", 3.0, true, false, 1.0, 0.0);
    illustration.fAdd3DLine(V, UplusV, "rgb(200,0,0)", 1.0, true, true,  6.0, 3.0);
    illustration.fAdd3DLine(U, UplusV, "rgb(0,200,0)", 1.5, true, true,  6.0, 3.0);

    // draw lines from bottom to top
    illustration.fAdd3DLine(O, W, "rgb(0,0,200)", 3.0, true, false, 1.0, 0.0);
    illustration.fAdd3DLine(U, t2, "rgb(0,0,200)", 2.0, true, true, 6.0, 3.0);
    illustration.fAdd3DLine(V, t3, "rgb(0,0,200)", 1.0, true, true, 6.0, 3.0);
    illustration.fAdd3DLine(UplusV, t4, "rgb(0,0,200)", 1.0, true, true, 6.0, 3.0);

    // draw top parallelogram
    illustration.fAdd3DLine(W, t2, "rgb(200,0,0)", 2.0, true, true, 6.0, 3.0);
    illustration.fAdd3DLine(W, t3, "rgb(0,200,0)", 1.5, true, true, 6.0, 3.0);
    illustration.fAdd3DLine(t3, t4, "rgb(200,0,0)", 1.0, true, true, 6.0, 3.0);
    illustration.fAdd3DLine(t2, t4, "rgb(0,200,0)", 1.5, true, true, 6.0, 3.0);

    const radius = 0.13;
    illustration.fCreateRightAngle3DLines(O, U, UxV, radius, ANGLE_COLOR, 1);
    illustration.fCreateRightAngle3DLines(O, V, UxV, radius, ANGLE_COLOR, 1);

    illustration.fAdd3DLine(O, UxV_offset, BLACK_COLOR, 3, true, false, 6.0, 3.0);

    illustration.fAdd3DCirclePixelRadius(O, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);

    illustration.fAdd3DEquationNoPopLine(0, O, U, 0.5, 1.0);
    illustration.fAdd3DEquationNoPopLine(1, O, V, 0.5, 1.0);
    illustration.fAdd3DEquationNoPopLine(2, O, W, 0.5, 1.0);

    illustration.fAdd3DPixelEquationAtVectorEndPoint(3, O, UxV_offset, 1.0);
}


//================================================================================
// The SIMPLE TRIPLE VECTOR PRODUCT canvas
//================================================================================
function fCH4_InitSimpleVectorTripleProductCanvas(figure_number_string, video_link_string)
{
    const radius = 0.15;
    var canvas;
    var illustration;
    canvas = document.getElementById("simple_triple_vectorproduct_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.65, -0.4, +0.50, +0.4, false, -1.75, -1.40, 1.75, 1.5, 1.0);   // coord space etc.
    var camera = new SamCameraObj(canvas,new Vec3(3.2, 2.5, 1.8), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0);
    illustration.fSetupCameras([camera]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0.0, 0.0, false);

    var O = illustration.fLazyAdd3DPoint(0.0, 0.0, 0.0, false);
    var U = illustration.fLazyAdd3DPoint(1.25, 0.0, 0.0, true);
    var V = illustration.fLazyAdd3DPoint(0.6, 0.0, -0.8, true);
    var UxV        = illustration.fCreateVectorProduct3DVector(U, V);
    var UxUxV      = illustration.fCreateVectorProduct3DVector(U, UxV);
    var normalized = illustration.fCreateNormalized3DVector(UxUxV);
    var factor     = illustration.fAdd1DPoint(-2.0, false);
    var support    = illustration.fScalar3DMult(normalized, factor, false);
    // create \proj{u}{v}, i.e., project v onto u
    var dotUV      = illustration.fCreate3DDotProduct(U, V);
    var dotUU      = illustration.fCreate3DDotProduct(U, U);
    factor         = illustration.fAddFunctionOfTwo1DPoints(dotUV, dotUU, SAM_FUNC_DIV, false);
    var Uscaled    = illustration.fScalar3DMult(U, factor, false);
    var Vproj      = illustration.fSub3DVectors(V, Uscaled, false);


    var p1_idx = illustration.fLazyAdd3DPoint(-1.5, 0.0, -1.5, false);
    var p2_idx = illustration.fLazyAdd3DPoint(+1.5, 0.0, -1.5, false);
    var p3_idx = illustration.fLazyAdd3DPoint(+1.5, 0.0, +1.5, false);
    var p4_idx = illustration.fLazyAdd3DPoint(-1.5, 0.0, +1.5, false);

    // draw ground plane
    illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 3.0, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);

    // draw right angle notation
    illustration.fCreateRightAngle3DLines(O, U, UxV, radius, ANGLE_COLOR, 1);
    illustration.fCreateRightAngle3DLines(O, V, UxV, radius, ANGLE_COLOR, 1);
    illustration.fCreateRightAngle3DLines(O, U, UxUxV, radius, ANGLE_COLOR, 1);
    illustration.fCreateRightAngle3DLines(O, UxUxV, UxV, radius, ANGLE_COLOR, 1);
    illustration.fCreateRightAngle3DLines(Vproj, O, V, radius, ANGLE_COLOR, 1);

    // draw vectors
    illustration.fAdd3DLine(O, U,   "rgb(200,0,0)", 2, true, false, 6.0, 3.0);
    illustration.fAdd3DLine(O, V,   "rgb(0,200,0)", 2, true, false, 6.0, 3.0);
    illustration.fAdd3DLine(O, UxV, "rgb(0,0,200)", 2, true, false, 6.0, 3.0);
    illustration.fAdd3DLine(O, UxUxV, "rgb(0,200,200)", 2, true, false, 6.0, 3.0);
    illustration.fAdd3DLine(O, support, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd3DLine(V, Vproj, "rgb(0,200,0)", 1, false, true, 6.0, 3.0);

    illustration.fAdd3DCirclePixelRadius(O, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd3DCirclePixelRadius(Vproj, 3, 0.0, "rgb(0,200,0)", "rgb(0,150,0)", true);

    illustration.fAdd3DPixelEquationAtVectorEndPoint(0, O, U, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(1, O, V, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(2, O, UxV, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(3, O, UxUxV, 1.0);
}

//================================================================================
// The TETRAHEDRON canvas
//================================================================================
function fCH4_InitTetrahedronCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("tetrahedron_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.0, -0.75, 1.0, 1.0, false, -1.5, -0.5, 1.5, 0.5, 1.0);   // coord space etc.
    var camera = new SamCameraObj(canvas,new Vec3(2.0, 3.0, 5.6), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.2, 0.0), 5.0);
    illustration.fSetupCameras([camera]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0.0, 0.0, false);

    //var orig = illustration.fLazyAdd3DPoint(0,0,0, false);
    var A = illustration.fLazyAdd3DPoint(-1, 0, -0.5, false);
    var B = illustration.fLazyAdd3DPoint(+1, 0, -0.5, false);
    var C = illustration.fLazyAdd3DPoint(+0, 0, +1, false);
    var D = illustration.fLazyAdd3DPoint(+0, 1.25, +0, false);
    var center = illustration.fLazyAdd3DPoint(0, 1.25*0.25, 0.25, false);
    var O = illustration.fLazyAdd3DPoint(+0, 0, +0, false);

    illustration.fAdd3DPolygon([A,B,C], 0, BLACK_COLOR, PLANE_COLOR_ALPHA, true);
    illustration.fAdd3DPolygonDepthCueLines([A,D,B,A,C,D,B,C], 1.0, 2.5, BLACK_COLOR, PLANE_COLOR_ALPHA, false);

    // draw the height
    illustration.fCreateRightAngle3DLines(O, D, B, 0.15, ANGLE_COLOR, 1);
    illustration.fAdd3DLine(D, O, BLACK_COLOR, 1.0, false, true, 6.0, 3.0);

    illustration.fAdd3DCirclePixelRadius(A, 2, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd3DCirclePixelRadius(B, 2, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd3DCirclePixelRadius(C, 2, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd3DCirclePixelRadius(D, 2, 0.0, BLACK_COLOR, BLACK_COLOR, true);

    illustration.fAdd3DPixelEquationAtVectorEndPoint(0, center, A, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(1, center, B, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(2, center, C, 1.0);
    illustration.fAdd3DPixelEquationAtVectorEndPoint(3, center, D, 1.0);
}

//================================================================================
// The TORUS canvas
//================================================================================

function fComputeTorusPoint(radius, tubeRadius, u, v)
{
    var cosv = Math.cos(v);
    var x = (radius + tubeRadius * cosv) * Math.cos(u);
    var y =	(radius + tubeRadius * cosv) * Math.sin(u);
    var z = tubeRadius * Math.sin(v);
    return {x:x, y:y, z:z};
}

function fCH4_InitTorusCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("torus_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.2, -0.15, +0.2, +0.15, false, -1.75, -1.40, 1.75, 1.5, 1.1);   // coord space etc.
    var camera = new SamCameraObj(canvas,new Vec3(0.0, 0.0, 5.2), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 0.8);
    illustration.fSetupCameras([camera]);
    illustration.fActivateDepth3DSorting(true);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    const tubeRadius = 0.15;
    const radius = 0.6;
    const tessU = 20;
    const tessV = 10;
    var deltaU = 2.0*Math.PI / tessU;
    var deltaV = 2.0*Math.PI / tessV;

    for(var ui = 0; ui < tessU; ui++)
    {
        var uf0 = deltaU * ui;
        var uf1 = deltaU * (ui+1);

        for(var vi = 0; vi < tessU; vi++)
        {
            var vf0 = deltaV * vi;
            var vf1 = deltaV * (vi+1);
            var A1 = fComputeTorusPoint(radius, tubeRadius, uf0, vf0)
            var A2 = fComputeTorusPoint(radius, tubeRadius, uf1, vf0)
            var A3 = fComputeTorusPoint(radius, tubeRadius, uf1, vf1)
            var A4 = fComputeTorusPoint(radius, tubeRadius, uf0, vf1)
            var P1 = illustration.fLazyAdd3DPoint(A1.x, A1.y, A1.z);
            var P2 = illustration.fLazyAdd3DPoint(A2.x, A2.y, A2.z);
            var P3 = illustration.fLazyAdd3DPoint(A3.x, A3.y, A3.z);
            var P4 = illustration.fLazyAdd3DPoint(A4.x, A4.y, A4.z);
            var idx = illustration.fAdd3DPolygon([P1,P2,P3,P4], 0.0, BLACK_COLOR, "rgb(255,0,0)", true);
            illustration.fActivateComputeDiffuseLighting(idx, true);
        }
    }
}
