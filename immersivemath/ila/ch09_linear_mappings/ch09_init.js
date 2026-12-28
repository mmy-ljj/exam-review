///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Str�m and Tomas Akenine-M�ller
///////////////////////////////////////////////////////////////////////////////////////////////
// init functions for this chapter...

//==============================================================================
// The Show two Lines Canvas
//================================================================================
function fCH8_InitXsquaredCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("X_squared_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;


    illustration = new SamIllustration3DObj(canvas, -1.875, -1.625, +1.875, +1.625, true, -1.75, -1.5, 1.75, 1.5, 0.90);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.5;
    illustration.mSquareSize = 0.25;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var starting_point = illustration.fLazyAdd2DPoint(-2.0, 4.0, false);

    // 
    // Plotting the curve y = x^2
    //
    var subdivisions = 100;
    var prev_point = starting_point;
    for(var xx=-2; xx<2; xx+=4/subdivisions)
    {
       var yy =  xx*xx;
       var next_point = illustration.fLazyAdd2DPoint(xx, yy, false);
       illustration.fAdd2DLine(prev_point, next_point, "rgba(0,0,0,1.0)", 2, false, true, 1.0, 0.0);
       prev_point = next_point;
    }
    
    //
    // Adding equation
    //
    var referencePointA_2D = illustration.fLazyAdd2DPoint(1.0, 0.75, false);
    var zerovector_2D = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    illustration.fAddPixelEquation(referencePointA_2D, referencePointA_2D, zerovector_2D, 0, "left", "top");
}

//==============================================================================
// The Show two Lines Canvas
//================================================================================
function fCH8_InitXsquaredSidewaysCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("X_squared_sideways_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;


    illustration = new SamIllustration3DObj(canvas, -1.875, -1.625, +1.875, +1.625, true, -1.75, -1.5, 1.75, 1.5, 0.90);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.5;
    illustration.mSquareSize = 0.25;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var starting_point = illustration.fLazyAdd2DPoint(4.0, -2.0, false);

    // 
    // Plotting the curve y = x^2
    //
    var subdivisions = 100;
    var prev_point = starting_point;
    for(var xx=-2; xx<2; xx+=4/subdivisions)
    {
       var yy =  xx*xx;
       var next_point = illustration.fLazyAdd2DPoint(yy, xx, false);
       illustration.fAdd2DLine(prev_point, next_point, "rgba(0,0,0,1.0)", 2, false, true, 1.0, 0.0);
       prev_point = next_point;
    }
    
    //
    // Adding equation
    //
//    var referencePointA_2D = illustration.fLazyAdd2DPoint(1.0, 0.75, false);
//    var zerovector_2D = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
//    var dummy = referencePointA_2D;
//    var lineEquationA_obj = illustration.fAddPixelEquation(referencePointA_2D, dummy, zerovector_2D, 0, "left", "top");


}

function fCH8_InitSimpleVectorMappingCanvas(figure_number_string, video_link_string)
{
    const radius = 0.25;
    const radius_factor_for_text = 1.2;
    var canvas;
    var illustration;

    canvas = document.getElementById("simple_vector_mapping");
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
    var p2_idx = illustration.fLazyAdd2DPoint(0.6, 1.0, true); // U
    var p3_idx = illustration.fLazyAdd2DPoint(1.0, 0.0, false); // V
//    var p4_idx = illustration.fLazyAdd2DPoint(0.8, 0.2, false); // W
    var outside_left = illustration.fLazyAdd2DPoint(-2.0, 0.0, false);
    var outside_right = illustration.fLazyAdd2DPoint(2.0, 0.0, false);

    var e1_coord = illustration.fLazyAdd2DPoint(1.05, -0.05, false);
    var e2_coord = illustration.fLazyAdd2DPoint(-0.05, 1.05, false);

    var p4_idx = illustration.fCreate2DProjection(p2_idx,p3_idx,false);

    // the following two points are used to position "[u,v]": the points are located a little further out than the arc end points
    //var p5_idx =   // not used
    illustration.fCreate2DPointFromLineSegment(p1_idx, p2_idx, radius*radius_factor_for_text);
    //var p6_idx = // not used
    // illustration.fCreate2DPointFromLineSegment(p1_idx, p3_idx, radius*radius_factor_for_text);


    illustration.fAdd2DLine(p1_idx, p2_idx, RED_COLOR, 2, true, false, 1.0, 0.0);
    var green_line = illustration.fAdd2DLine(outside_left, outside_right, GREEN_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(green_line, [false, true]);

    illustration.fAdd2DLine(p1_idx, p4_idx, HIGHLIGHT_VECTOR_COLOR, 4, true, false, 1.0, 0.0);

//    illustration.fAddArc(p1_idx, p2_idx, p3_idx, radius, ANGLE_COLOR, 1, false);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var offset_idxs_00 = illustration.fCreateTextOffsetPoints(p1_idx, p2_idx, 0.5, 1);
    illustration.fAddPixelEquation(offset_idxs_00.mean2D_idx, offset_idxs_00.quad2D_idx, zero_offset, 0, "wrt_to_text_point", "wrt_to_text_point");
    var offset_idxs_02 = illustration.fCreateTextOffsetPoints(p1_idx, p4_idx, 0.5, 0);
    illustration.fAddPixelEquation(offset_idxs_02.mean2D_idx, offset_idxs_02.quad2D_idx, zero_offset, 1, "wrt_to_text_point", "wrt_to_text_point");

    illustration.fAddPixelEquation(e1_coord, e1_coord, zero_offset, 2, "right", "top");
    illustration.fAddPixelEquation(e2_coord, e2_coord, zero_offset, 3, "right", "top");

}

function fCH8_InitComplexVectorMappingCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("complex_vector_mapping");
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

    var origin = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var input_vector = illustration.fLazyAdd2DPoint(0.8, 0.3, true);

    var th = illustration.fAdd1DPoint(Math.PI/3.0, false);
    var A = illustration.fCreateRotation2DMatrix(th);
    var output_vector = illustration.fMultiplyMatrixByVector2D(A, input_vector);

    var e1_coord = illustration.fLazyAdd2DPoint(1.05, -0.05, false);
    var e2_coord = illustration.fLazyAdd2DPoint(-0.05, 1.05, false);

    //var red_input_arrow =  // not used
    illustration.fAdd2DLine(origin, input_vector, RED_COLOR, 2, true, false, 1.0, 0.0);
    //var blue_output_arrow = // not used
    illustration.fAdd2DLine(origin, output_vector, BLUE_COLOR, 4, true, false, 1.0, 0.0);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var offset_idxs_00 = illustration.fCreateTextOffsetPoints(origin, input_vector, 0.5, 1);
    illustration.fAddPixelEquation(offset_idxs_00.mean2D_idx, offset_idxs_00.quad2D_idx, zero_offset, 0, "wrt_to_text_point", "wrt_to_text_point");
    var offset_idxs_02 = illustration.fCreateTextOffsetPoints(origin, output_vector, 0.5, 0);
    illustration.fAddPixelEquation(offset_idxs_02.mean2D_idx, offset_idxs_02.quad2D_idx, zero_offset, 1, "wrt_to_text_point", "wrt_to_text_point");

    illustration.fAddPixelEquation(e1_coord, e1_coord, zero_offset, 2, "right", "top");
    illustration.fAddPixelEquation(e2_coord, e2_coord, zero_offset, 3, "right", "top");
}

function fCH8_InitColumnsAreImagesOfBasisVectorsCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("columns_are_images_of_basis_vectors");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -2.5, -3.0, +2.5, +1.75, true, -1.5, -1.5, 1.5, 1.5, 1.0);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 1.0;
    illustration.mSquareSize = 0.25;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var origin = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var input_vector = illustration.fLazyAdd2DPoint(1.0, 0.0, false);
    var second_input_vector = illustration.fLazyAdd2DPoint(0.0, 1.0, false);

    var th = illustration.fAdd1DPoint(Math.PI/2.0, false);
    var A = illustration.fCreateRotation2DMatrix(th);
    var output_vector = illustration.fMultiplyMatrixByVector2D(A, input_vector);
    var second_output_vector = illustration.fMultiplyMatrixByVector2D(A, second_input_vector);

    var e1_coord = illustration.fLazyAdd2DPoint(1.5, -0.05, false);
    var e2_coord = illustration.fLazyAdd2DPoint(-0.05, 1.5, false);

    var red_input_arrow =  illustration.fAdd2DLine(origin, input_vector, RED_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(red_input_arrow, [true, true, true, false]);

    var blue_output_arrow = illustration.fAdd2DLine(origin, output_vector, BLUE_COLOR, 4, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(blue_output_arrow, [false, true, true, false]);

    var red_second_input_arrow =  illustration.fAdd2DLine(origin, second_input_vector, RED_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(red_second_input_arrow, [false, false, false, true, true, true]);

    var green_second_output_arrow = illustration.fAdd2DLine(origin, second_output_vector, GREEN_COLOR, 4, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(green_second_output_arrow, [false, false, false, false, true, true]);

    var zeroOffset = illustration.fLazyAdd2DPoint(0,0,false);


    var referencePoint_e1_2D = illustration.fLazyAdd2DPoint(1.0, 0.0, false);
    var e1_text = illustration.fAddPixelEquation(referencePoint_e1_2D, referencePoint_e1_2D, zeroOffset, 0, "left", "bottom");
    illustration.fSetVisibilityBooleans(e1_text, [true, true, true, false]);

    var referencePointBlue2D = illustration.fLazyAdd2DPoint(0.1, 1.0, false);
    var blueResult = illustration.fAddPixelEquation(referencePointBlue2D, referencePointBlue2D, zeroOffset, 1, "left", "center");
    illustration.fSetVisibilityBooleans(blueResult, [false, true, true, false]);

    var referencePoint_e2_2D = illustration.fLazyAdd2DPoint(0.1, 1.0, false);
    var e2_text = illustration.fAddPixelEquation(referencePoint_e2_2D, referencePoint_e2_2D, zeroOffset, 5, "left", "bottom");
    illustration.fSetVisibilityBooleans(e2_text, [false, false, false, true]);

    var referencePointGreen2D = illustration.fLazyAdd2DPoint(-1.5, 0.25, false);
    var greenResult = illustration.fAddPixelEquation(referencePointGreen2D, referencePointGreen2D, zeroOffset, 6, "left", "center");
    illustration.fSetVisibilityBooleans(greenResult, [false, false, false, false, true]);

    var referencePointEqn2D = illustration.fLazyAdd2DPoint(0.0, -2.5, false);
    var offsetEqn = illustration.fLazyAdd2DPoint(0.0,0.0,false);
    var emptyEquation = illustration.fAddPixelEquation(referencePointEqn2D, referencePointEqn2D, offsetEqn, 7, "center", "bottom");
    illustration.fSetVisibilityBooleans(emptyEquation, [false, false, true]);

    // Now animations. 

    // The left column that is flying, first position...
    var referencePointLeftColumnTopPosition2D = illustration.fLazyAdd2DPoint(1.2, 0.72, false);
    var leftColumnTopPosition = illustration.fAddPixelEquation(referencePointLeftColumnTopPosition2D, referencePointLeftColumnTopPosition2D, zeroOffset, 2, "center", "bottom");

    // ... and second position...
    var referencePointLeftColumnBottomPosition2D = illustration.fLazyAdd2DPoint(0.13, -2.5, false);
    var leftColumnBottomPosition = illustration.fAddPixelEquation(referencePointLeftColumnBottomPosition2D, referencePointLeftColumnBottomPosition2D, zeroOffset, 2, "center", "bottom");

    // ... and the animation itself...
    var leftColumnTopToBottom = illustration.fAddAnimatedPixelEquation(leftColumnTopPosition, leftColumnBottomPosition, 2, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(leftColumnTopToBottom, [false, false, true, false]);

    // followed by what comes afterwards in following slides. 
    var referencePointLeftColumnAfter2D = illustration.fLazyAdd2DPoint(0.13, -2.5, false);
    var leftColumnAfter = illustration.fAddPixelEquation(referencePointLeftColumnAfter2D, referencePointLeftColumnAfter2D, zeroOffset, 3, "center", "bottom");
    illustration.fSetVisibilityBooleans(leftColumnAfter, [false, false, false, true]);

    // The right column that is flying, first position...
    var referencePointRightColumnTopPosition2D = illustration.fLazyAdd2DPoint(-0.65, -0.03, false);
    var leftColumnTopPosition = illustration.fAddPixelEquation(referencePointRightColumnTopPosition2D, referencePointRightColumnTopPosition2D, zeroOffset, 4, "center", "bottom");

    // ... and second position...
    var referencePointRightColumnBottomPosition2D = illustration.fLazyAdd2DPoint(0.13, -2.5, false);
    var leftColumnBottomPosition = illustration.fAddPixelEquation(referencePointRightColumnBottomPosition2D, referencePointRightColumnBottomPosition2D, zeroOffset, 4, "center", "bottom");

    // ... and the animation itself...
    var leftColumnTopToBottom = illustration.fAddAnimatedPixelEquation(leftColumnTopPosition, leftColumnBottomPosition, 4, 1000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(leftColumnTopToBottom, [false, false, false, false, false, true]);

}

//============================================================================
// The CubeShadow 3D canvas
//============================================================================
function fCH8_InitCubeShadow3DCanvas(figure_number_string, video_link_string)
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

    var SplusR = illustration.fLazyAdd3DPoint(-1.3+0.6983*rx, 0.0+0.6983*ry, -1.0+0.6983*rz, false);

    //================================ DRAW STUFF ==========================

    // draw the plane
    var plane = illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 2.5, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);
    illustration.fSetSortBoolean(plane, false);    

    // draw the normal
    var thecircle = illustration.fAdd3DCirclePixelRadius(S, 4, 0.0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fSetSortBoolean(thecircle, false);    

    var thenormal = illustration.fAdd3DLine(S, N, BLACK_COLOR, 3, true, false, 6.0 ,3.0);
    illustration.fSetSortBoolean(thenormal, false);    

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

    illustration.fSetVisibilityBooleans(cube_side0, [false, false, false, false, true, true]);
    illustration.fSetVisibilityBooleans(cube_side1, [false, false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(cube_side2, [false, false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(cube_side3, [false, false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(cube_side4, [false, false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(cube_side5, [false, false, false, false, false, true]);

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

    illustration.fSetVisibilityBooleans(cubeshade_side0, [false, false, false, false, true, true]);
    illustration.fSetVisibilityBooleans(cubeshade_side1, [false, false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(cubeshade_side2, [false, false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(cubeshade_side3, [false, false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(cubeshade_side4, [false, false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(cubeshade_side5, [false, false, false, false, false, true]);


    // Draw cube points 
    var cube000point = illustration.fAdd3DCirclePixelRadius(cube000, 4, 0.0, BLACK_COLOR, RED_COLOR, true);
    var cube001point = illustration.fAdd3DCirclePixelRadius(cube001, 4, 0.0, BLACK_COLOR, RED_COLOR, true);
    var cube010point = illustration.fAdd3DCirclePixelRadius(cube010, 4, 0.0, BLACK_COLOR, RED_COLOR, true);
    var cube011point = illustration.fAdd3DCirclePixelRadius(cube011, 4, 0.0, BLACK_COLOR, RED_COLOR, true);
//    var cube100point = illustration.fAdd3DCirclePixelRadius(cube100, 4, 0.0, BLACK_COLOR, RED_COLOR, true);
//    var cube101point = illustration.fAdd3DCirclePixelRadius(cube101, 4, 0.0, BLACK_COLOR, RED_COLOR, true);
//    var cube110point = illustration.fAdd3DCirclePixelRadius(cube110, 4, 0.0, BLACK_COLOR, RED_COLOR, true);
//    var cube111point = illustration.fAdd3DCirclePixelRadius(cube111, 4, 0.0, BLACK_COLOR, RED_COLOR, true);

    illustration.fSetVisibilityBooleans(cube000point, [true, true, true, true, true, false]);
    illustration.fSetVisibilityBooleans(cube001point, [false, false, false, false, true, false]);
    illustration.fSetVisibilityBooleans(cube010point, [false, false, false, false, true, false]);
    illustration.fSetVisibilityBooleans(cube011point, [false, false, false, false, true, false]);
//    illustration.fSetVisibilityBooleans(cube100point, [false, false, false, true, false]);
//    illustration.fSetVisibilityBooleans(cube101point, [false, false, false, true, false]);
//    illustration.fSetVisibilityBooleans(cube110point, [false, false, false, true, false]);
//    illustration.fSetVisibilityBooleans(cube111point, [false, false, false, true, false]);

    // Draw cube shadow points 
    var cube000shadepoint = illustration.fAdd3DCirclePixelRadius(cube000shade, 4, 0.0, BLACK_COLOR, RED_COLOR, true);
    var cube001shadepoint = illustration.fAdd3DCirclePixelRadius(cube001shade, 4, 0.0, BLACK_COLOR, RED_COLOR, true);
    var cube010shadepoint = illustration.fAdd3DCirclePixelRadius(cube010shade, 4, 0.0, BLACK_COLOR, RED_COLOR, true);
    var cube011shadepoint = illustration.fAdd3DCirclePixelRadius(cube011shade, 4, 0.0, BLACK_COLOR, RED_COLOR, true);
//    var cube100shadepoint = illustration.fAdd3DCirclePixelRadius(cube100shade, 4, 0.0, BLACK_COLOR, RED_COLOR, true);
//    var cube101shadepoint = illustration.fAdd3DCirclePixelRadius(cube101shade, 4, 0.0, BLACK_COLOR, RED_COLOR, true);
//    var cube110shadepoint = illustration.fAdd3DCirclePixelRadius(cube110shade, 4, 0.0, BLACK_COLOR, RED_COLOR, true);
//    var cube111shadepoint = illustration.fAdd3DCirclePixelRadius(cube111shade, 4, 0.0, BLACK_COLOR, RED_COLOR, true);

    illustration.fSetVisibilityBooleans(cube000shadepoint,[true, true, true, true, true, false]);
    illustration.fSetVisibilityBooleans(cube001shadepoint,[false, false, false, false, true, false]);
    illustration.fSetVisibilityBooleans(cube010shadepoint,[false, false, false, false, true, false]);
    illustration.fSetVisibilityBooleans(cube011shadepoint,[false, false, false, false, true, false]);
//    illustration.fSetVisibilityBooleans(cube100shadepoint,[false, false, false, true, false]);
//    illustration.fSetVisibilityBooleans(cube101shadepoint,[false, false, false, true, false]);
//    illustration.fSetVisibilityBooleans(cube110shadepoint,[false, false, false, true, false]);
//    illustration.fSetVisibilityBooleans(cube111shadepoint,[false, false, false, true, false]);


    // Draw line from cube point to cube shadow point
    var projection_ray000 = illustration.fAdd3DLine(cube000, cube000shade, "rgb(128,0,0)", 1, false, false, 6.0, 3.0);
    var projection_ray001 = illustration.fAdd3DLine(cube001, cube001shade, "rgb(128,0,0)", 1, false, false, 6.0, 3.0);
    var projection_ray011 = illustration.fAdd3DLine(cube011, cube011shade, "rgb(128,0,0)", 1, false, false, 6.0, 3.0);
    var projection_ray010 = illustration.fAdd3DLine(cube010, cube010shade, "rgb(128,0,0)", 1, false, false, 6.0, 3.0);

    illustration.fSetVisibilityBooleans(projection_ray000, [false, false, false, true, true, false]);
    illustration.fSetVisibilityBooleans(projection_ray001, [false, false, false, false, true, false]);
    illustration.fSetVisibilityBooleans(projection_ray011, [false, false, false, false, true, false]);
    illustration.fSetVisibilityBooleans(projection_ray010, [false, false, false, false, true, false]);

    //var vector_along_which_to_project =
    illustration.fAdd3DLine(S, SplusR, BLACK_COLOR, 3, true, false, 6.0, 3.0);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);




    illustration.fAdd3DPixelEquationAtVectorEndPoint(0, N, S, 1.0);
    var normal_text = illustration.fCreateTextOffsetPoint3D(S, N, 0.5, 1);
    illustration.fAdd3DPixelEquation(normal_text, S, N, 2, zero_offset, 1, "wrt_to_text_point", "wrt_to_text_point");
    var r_text = illustration.fCreateTextOffsetPoint3D(S, SplusR, 0.5, 1);
    illustration.fAdd3DPixelEquation(r_text, S, SplusR, 2, zero_offset, 2, "wrt_to_text_point", "wrt_to_text_point");

//    illustration.fAdd3DPixelEquationAtVectorEndPoint(2, N, SplusR, 1.0);
    var P_point_eqn = illustration.fAdd3DPixelEquationAtVectorEndPoint(3, S, cube000, 1.0);
    illustration.fSetVisibilityBooleans(P_point_eqn, [true, true, true, true, false]);

    var Pprime_point_eqn = illustration.fAdd3DPixelEquationAtVectorEndPoint(4, S, cube000shade, 1.0);
    illustration.fSetVisibilityBooleans(Pprime_point_eqn, [true, true, true, true, false]);

    var OPvector = illustration.fAdd3DLine(S, cube000, RED_COLOR, 3, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(OPvector, [false, true, true, false]);
    var OPprimevector = illustration.fAdd3DLine(S, cube000shade, RED_COLOR, 3, true, false, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(OPprimevector, [false, false, true, false]);


    var mtxX_txt_offset = illustration.fCreateTextOffsetPoint3D(S, cube000, 0.5, 1);
    var mtxX = illustration.fAdd3DPixelEquation(mtxX_txt_offset, S, cube000, 2, zero_offset, 5, "wrt_to_text_point", "wrt_to_text_point");
    illustration.fSetVisibilityBooleans(mtxX, [false, true, true, false]);

    var mtxYAX_txt_offset = illustration.fCreateTextOffsetPoint3D(S, cube000shade, 0.5, 1);
    var mtxYAX = illustration.fAdd3DPixelEquation(mtxYAX_txt_offset, S, cube000shade, 2, zero_offset, 6, "wrt_to_text_point", "wrt_to_text_point");
    illustration.fSetVisibilityBooleans(mtxYAX, [false, false, true, false]);

}
