///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Str�m and Tomas Akenine-M�ller
///////////////////////////////////////////////////////////////////////////////////////////////
// init functions for this chapter...


//================================================================================
// The MAP TO POINT canvas
//================================================================================
function fCH2_InitMapToPointCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("map_to_point_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.5, -0.98, +1.5, +0.98, false, -1.5, -0.5, 1.5, 0.5, 0.9);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    //illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var img_origin = illustration.fLazyAdd2DPoint(-1.5, 0.98, false);
    illustration.fAddImage("palma_small_osm.jpg", img_origin, 1.0, 1.0);

    var x1, x2, y1, y2;
    var delta = 0.3;
    var pos;
    var abc = "ABCDEFGHIJKLMOPQRST";
    var loop = 0;
    for(var x=-1.5; x <1.5; x += delta)
    {
        x1 = illustration.fLazyAdd2DPoint(x, -0.98, false);
        x2 = illustration.fLazyAdd2DPoint(x, +0.98, false);
        illustration.fAdd2DLine(x1, x2, GRAY_COLOR, 1, false, false, 1.0, 0.0);
        pos = illustration.fLazyAdd2DPoint(x+delta*0.5, -0.75-delta*0.5, false);
        if(loop <= 10) illustration.fAddBoldText(pos, pos, BLUE_COLOR, abc.charAt(loop), 0, "center", "middle");
        loop++;
    }
    loop=0;
    for(var y=-0.98; y <0.9; y += delta)
    {
        y1 = illustration.fLazyAdd2DPoint(-1.5, y, false);
        y2 = illustration.fLazyAdd2DPoint(+1.5, y, false);
        illustration.fAdd2DLine(y1, y2, GRAY_COLOR, 1, false, false, 1.0, 0.0);
        pos = illustration.fLazyAdd2DPoint(+1.30+delta*0.5, y+delta*0.5, false);
        if(loop < 6) illustration.fAddBoldText(pos, pos, BLUE_COLOR, (loop+1).toString(), 0, "center", "middle");
        loop++;
     }

    var start = illustration.fLazyAdd2DPoint(-0.625, 0.4, false);
    var circ = illustration.fLazyAdd2DPoint(0.75, 0.25, false);
    //var circ = illustration.fLazyAdd2DPoint(0.75, 0.25, false);
    illustration.fAdd2DCirclePixelRadius(circ, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd2DLine(start, circ, BLACK_COLOR, 2, true, false, 1.0, 0.0);

    var copyright_pos = illustration.fLazyAdd2DPoint(0, 0.75+delta*0.5, false);
    illustration.fAddBoldText(copyright_pos, copyright_pos, BLACK_COLOR, COPYRIGHT_STRING + " OpenStreetMap 贡献者", 0, "center", "middle");
}

// (ox,oy) is the origin, (dx, dy) is the direction
// the box is from (-halfwidth, -halfheight, halfwidth, halfheight)
function fCh2_intersectionRayBox(halfwidth, halfheight, ox, oy, dx, dy)
{
    var tx = 100000000.0;       // big number...
    var ty = 100000000.0;
    var t1,t2, t;
    if(dx != 0.0)
    {
        t1 = (+halfwidth - ox) / dx;
        t2 = (-halfwidth - ox) / dx;
        tx = Math.max(t1,t2);
    }
    if(dy != 0.0)
    {
        t1 = (+halfheight - oy) / dy;
        t2 = (-halfheight - oy) / dy;
        ty = Math.max(t1,t2);
    }
    t = Math.min(tx,ty);
    return {x: ox + t*dx, y: oy + t*dy};
}

function fCh2_addCoordSystem(illustration, halfwidth, halfheight, e1x, e1y, e2x, e2y, visibility_array, eq_e1_no, eq_e2_no)
{
    var obj, loop;
    var p1, p2, P1, P2;
    var o1x,o1y, o2x,o2y;

    // walk in e1 direction first
    loop = 0;
    o1x = o1y = o2x = o2y = 0.0;
    while(o1x <= halfwidth && o1x >= -halfwidth && o1y <= halfheight && o1y >= -halfheight)
    {
        p1  = fCh2_intersectionRayBox(halfwidth, halfheight, o1x,o1y, e2x, e2y);
        p2  = fCh2_intersectionRayBox(halfwidth, halfheight, o1x,o1y, -e2x, -e2y);
        P1  = illustration.fLazyAdd2DPoint(p1.x, p1.y, false);
        P2  = illustration.fLazyAdd2DPoint(p2.x, p2.y, false);
        obj = illustration.fAdd2DLine(P1, P2, LIGHT_BLUE_COLOR, 2, false, false, 6, 3);
        illustration.fSetVisibilityBooleans(obj, visibility_array);
        if(loop > 0)
        {
            p1  = fCh2_intersectionRayBox(halfwidth, halfheight, o2x,o2y, e2x, e2y);
            p2  = fCh2_intersectionRayBox(halfwidth, halfheight, o2x,o2y, -e2x, -e2y);
            P1  = illustration.fLazyAdd2DPoint(p1.x, p1.y, false);
            P2  = illustration.fLazyAdd2DPoint(p2.x, p2.y, false);
            obj = illustration.fAdd2DLine(P1, P2, LIGHT_BLUE_COLOR, 2, false, false, 6, 3);
            illustration.fSetVisibilityBooleans(obj, visibility_array);
        }
        o1x += e1x; o1y += e1y;
        o2x -= e1x; o2y -= e1y;
        loop++;
    }

    // walk in e2 direction
    loop = 0;
    o1x = o1y = o2x = o2y = 0.0;
    while(o1x <= halfwidth && o1x >= -halfwidth && o1y <= halfheight && o1y >= -halfheight)
    {
        p1  = fCh2_intersectionRayBox(halfwidth, halfheight, o1x,o1y, e1x, e1y);
        p2  = fCh2_intersectionRayBox(halfwidth, halfheight, o1x,o1y, -e1x, -e1y);
        P1  = illustration.fLazyAdd2DPoint(p1.x, p1.y, false);
        P2  = illustration.fLazyAdd2DPoint(p2.x, p2.y, false);
        obj = illustration.fAdd2DLine(P1, P2, LIGHT_BLUE_COLOR, 2, false, false, 6, 3);
        illustration.fSetVisibilityBooleans(obj, visibility_array);
        if(loop > 0)
        {
            p1  = fCh2_intersectionRayBox(halfwidth, halfheight, o2x,o2y, e1x, e1y);
            p2  = fCh2_intersectionRayBox(halfwidth, halfheight, o2x,o2y, -e1x, -e1y);
            P1  = illustration.fLazyAdd2DPoint(p1.x, p1.y, false);
            P2  = illustration.fLazyAdd2DPoint(p2.x, p2.y, false);
            obj = illustration.fAdd2DLine(P1, P2, LIGHT_BLUE_COLOR, 2, false, false, 6, 3);
            illustration.fSetVisibilityBooleans(obj, visibility_array);
        }
        o1x += e2x; o1y += e2y;
        o2x -= e2x; o2y -= e2y;
        loop++;
    }

    var O  = illustration.fLazyAdd2DPoint(0.0, 0.0, false);
    var E1 = illustration.fLazyAdd2DPoint(e1x, e1y, false);
    var E2 = illustration.fLazyAdd2DPoint(e2x, e2y, false);

    obj = illustration.fAdd2DLine(O, E1, BLACK_COLOR, 3, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(obj, visibility_array);
    obj = illustration.fAdd2DLine(O, E2, BLACK_COLOR, 3, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(obj, visibility_array);

    if(eq_e1_no >=0)
    {
        obj = illustration.fAdd2DPixelEquationAtVectorEndPoint(eq_e1_no, O, E1, 1.0);
        illustration.fSetVisibilityBooleans(obj, visibility_array);
    }
    if(eq_e2_no >=0)
    {
        obj = illustration.fAdd2DPixelEquationAtVectorEndPoint(eq_e2_no, O, E2, 1.0);
        illustration.fSetVisibilityBooleans(obj, visibility_array);
    }

}

//================================================================================
// The MAP BASIS canvas
//================================================================================
function fCH2_InitMapBasisCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("map_basis_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    const factor = 2;
    illustration = new SamIllustration3DObj(canvas, -1.5*factor, -0.98*factor, +1.5*factor, +0.98*factor, false, -1.5, -0.5, 1.5, 0.5, 1.2);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    //illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var img_origin = illustration.fLazyAdd2DPoint(-1.5*factor, 0.98*factor, false);
    illustration.fAddImage("palma_osm.jpg", img_origin, 1.0, 1.0);
    var O  = illustration.fLazyAdd2DPoint(0.0, 0.0, false);

    fCh2_addCoordSystem(illustration, factor*1.5, factor, 1.0,0.0, 0.0, 1.0,   [true, false], 0,1);
    fCh2_addCoordSystem(illustration, factor*1.5, factor, -1.0,0.0, 0.0, -1.0, [false, true, false], 2,3);
    fCh2_addCoordSystem(illustration, factor*1.5, factor, 2.0,0.0, 0.0, 0.5,   [false, false, true, false], 4,5);
    fCh2_addCoordSystem(illustration, factor*1.5, factor, 1.0,0.5, -0.5, 1.0,  [false, false, false, true, false], 6,7);
    fCh2_addCoordSystem(illustration, factor*1.5, factor, 1.2,0.1, 0.4, 0.65,  [false, false,false, false, true], 8,9);

    illustration.fAdd2DCirclePixelRadius(O, 6, 0.0, BLACK_COLOR, BLACK_COLOR, true);

/*
    var start = illustration.fLazyAdd2DPoint(-0.625, 0.4, false);
    var circ = illustration.fLazyAdd2DPoint(0.75, 0.25, false);
    //var circ = illustration.fLazyAdd2DPoint(0.75, 0.25, false);
    illustration.fAdd2DCirclePixelRadius(circ, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd2DLine(start, circ, BLACK_COLOR, 2, true, false, 1.0, 0.0);
*/
    var copyright_pos = illustration.fLazyAdd2DPoint(0, 0.98*factor - 0.25, false);
    illustration.fAddBoldText(copyright_pos, copyright_pos, BLACK_COLOR, COPYRIGHT_STRING + " OpenStreetMap 贡献者", 0, "center", "middle");
}


// No longer in use.
//================================================================================
// The DIRECTED LINE SEGMENT DEFINITION canvas
//================================================================================
function fCH2_InitDirectedLineSegmentDefCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("directed_line_seg_def_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -1.25, -0.60, +1.25, +0.87, false, -1.5, -0.5, 1.5, 0.5, 0.5);
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetVideoLink(video_link_string);

    var ax = -0.9, ay = -0.1;
    var dx = 1.6,  dy = 0.7;
    var dy_offset = illustration.fLazyAdd2DPoint(0, 10,false);
    var zero_offset = illustration.fLazyAdd2DPoint(0, 0,false);
    var mdy_offset = illustration.fLazyAdd2DPoint(0, 5,false);
    var A = illustration.fLazyAdd2DPoint(ax, ay, false);
    var B = illustration.fLazyAdd2DPoint(ax+dx, ay+dy, false);

    const scale = 0.24;
    var At = illustration.fLazyAdd2DPoint(ax+dy*scale, ay-dx*scale, false);
    var Bt = illustration.fLazyAdd2DPoint(ax+dx+dy*scale, ay+dy-dx*scale, false);

    illustration.fAdd2DCirclePixelRadius(A, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(B, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    illustration.fAdd2DLine(A, B, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(A, At, GRAY_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd2DLine(B, Bt, GRAY_COLOR, 1, false, true, 6.0, 3.0);

    var At_coords = illustration.fGet1DIndicesFrom2DPoint(At);
    var Bt_coords = illustration.fGet1DIndicesFrom2DPoint(Bt);
    var mx = illustration.fAddFunctionOfTwo1DPoints(At_coords.x, Bt_coords.x, SAM_FUNC_MEAN, false);
    var my = illustration.fAddFunctionOfTwo1DPoints(At_coords.y, Bt_coords.y, SAM_FUNC_MEAN, false);
    var M  = illustration.fAdd2DPoint(mx, my);
    illustration.fAdd2DLine(M, At, GRAY_COLOR, 1, true, false, 6.0, 3.0);
    illustration.fAdd2DLine(M, Bt, GRAY_COLOR, 1, true, false, 6.0, 3.0);
    illustration.fAddPixelEquation(A, A, dy_offset, 0, "center", "bottom");
    illustration.fAddPixelEquation(B, B, dy_offset, 1, "center", "bottom");

    var text_pos;
    text_pos = illustration.fCreateTextOffsetPoints(A, B, 0.55, 2);
    illustration.fAddPixelEquation(text_pos.mean2D_idx, text_pos.quad2D_idx, zero_offset, 2, "wrt_to_text_point", "wrt_to_text_point");
    text_pos = illustration.fCreateTextOffsetPoints(At, Bt, 0.45, 0);
    illustration.fAddPixelEquation(text_pos.mean2D_idx, text_pos.quad2D_idx, mdy_offset, 3, "wrt_to_text_point", "wrt_to_text_point");
}

//=============================================================================
// The MIDDLE POINT FORMULA canvas
//=============================================================================
function fCH2_InitMiddlePointFormulaCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("middle_point_formula_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -1.25, -0.60, +1.25, +0.87, false, -1.5, -0.5, 1.5, 0.5, 0.75);
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var ax = -0.3, ay = 0.5;
    var dx = 0.8,  dy = -0.3;
    var A = illustration.fLazyAdd2DPoint(ax, ay, true);
    var B = illustration.fLazyAdd2DPoint(ax+dx, ay+dy, true);

    var N = illustration.fAdd2DVectors(A,B,false);
    var half = illustration.fAdd1DPoint(0.5, false);
    var M = illustration.fScalarMult2DVector(half, N, false);
    var O = illustration.fLazyAdd2DPoint(-0.5, -0.3, true);
    var zero = illustration.fLazyAdd2DPoint(0.0, 0.0, false);

    illustration.fAdd2DCirclePixelRadius(A, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(B, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(M, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(O, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    illustration.fAdd2DLine(A, B, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(O, A, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(O, B, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(O, M, BLACK_COLOR, 2, false, false, 1.0, 0.0);

    illustration.fAdd2DPixelEquationAtVectorEndPoint(0, O, A, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, O, B, 1.0);
    illustration.fAdd2DEquationNoPopLine(2, B, A, 0.5, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(3, M, O, 1.0);
}

//=============================================================================
// The MASS CENTER POINT FORMULA canvas
//=============================================================================
function fCH2_InitMassCenterPointFormulaCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("mass_center_point_formula_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -1.25, -0.60, +1.25, +0.87, false, -1.5, -0.5, 1.5, 0.5, 0.75);
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var half = illustration.fAdd1DPoint(0.5, false);
    var third = illustration.fAdd1DPoint(0.33333333, false);
    var A = illustration.fLazyAdd2DPoint(-1.00, 0.2, true);
    var B = illustration.fLazyAdd2DPoint(0.6, 0.65, true);
    var C = illustration.fLazyAdd2DPoint(1.0, -0.3, true);
    var BC = illustration.fAdd2DVectors(B, C, false);
    var Ap = illustration.fScalarMult2DVector(half, BC, false);
    var O = illustration.fLazyAdd2DPoint(-0.8, -0.37, true);
    var zero = illustration.fLazyAdd2DPoint(0.0, 0.0, false);

    var ABC = illustration.fAdd2DVectors(A, BC, false);
    var M = illustration.fScalarMult2DVector(third, ABC, false);

    var AC = illustration.fAdd2DVectors(A, C, false);
    var AB = illustration.fAdd2DVectors(A, B, false);
    var Bp = illustration.fScalarMult2DVector(half, AC, false);

    var AB2 = illustration.fScalarMult2DVector(CONST_HALF, AB, false);
    var AC2 = illustration.fScalarMult2DVector(CONST_HALF, AC, false);

    illustration.fAdd2DCirclePixelRadius(A, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(B, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(C, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    var ApPoint = illustration.fAdd2DCirclePixelRadius(Ap, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    illustration.fSetVisibilityBooleans(ApPoint, [true, false]);
    illustration.fAdd2DCirclePixelRadius(O, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(M, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    var BpPoint = illustration.fAdd2DCirclePixelRadius(Bp, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    illustration.fSetVisibilityBooleans(BpPoint, [false, true]);
    illustration.fAdd2DLine(A, B, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(B, C, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(C, A, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    var Amedian = illustration.fAdd2DLine(A, Ap, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(Amedian, [true, false]);
    var Bmedian = illustration.fAdd2DLine(B, Bp, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(Bmedian, [false, true]);

    var obj;
    var O_offset = illustration.fLazyAdd2DPoint(15, 0, false);
    illustration.fAddPixelEquation(O, O, O_offset, 4, "center", "center");

    illustration.fAdd2DPixelEquationAtVectorEndPoint(0, Ap,  A, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, AC2, B, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(2, AB2, C, 1.0);
    obj = illustration.fAdd2DEquationNoPopLine(5, A, Ap, 2/3, 1.0);     // M
    illustration.fSetVisibilityBooleans(obj, [true, false]);
    obj = illustration.fAdd2DEquationNoPopLine(3, C, B, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [true, false]);
    obj = illustration.fAdd2DEquationNoPopLine(6, A, Ap, 0.4, 1.0);
    illustration.fSetVisibilityBooleans(obj, [true, false]);
    obj = illustration.fAdd2DEquationNoPopLine(7, A, Ap, 0.85, 1.0);
    illustration.fSetVisibilityBooleans(obj, [true, false]);

    obj = illustration.fAdd2DEquationNoPopLine(8, A, C, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd2DEquationNoPopLine(9, Bp, B, 2/3, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd2DEquationNoPopLine(10, Bp, B, 1/6, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd2DEquationNoPopLine(11, Bp, B, 0.4, 1.0);     // M
    illustration.fSetVisibilityBooleans(obj, [false, true]);
}

//================================================================================
// The LINE SEGMENT EQUIVALENT canvas
//================================================================================
function fCH2_InitLineSegmentEquivalentCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("line_seg_equivalent_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -1.25, -0.60, +1.25, +0.87, false, -1.5, -0.5, 1.5, 0.5, 0.75);
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var ax = -0.95, ay = -0.1;
    var dx = 1.6,  dy = 0.7;
    var cx = -0.6, cy = -0.4;
    var A = illustration.fLazyAdd2DPoint(ax, ay, false);
    var B = illustration.fLazyAdd2DPoint(ax+dx, ay+dy, false);
    var C = illustration.fLazyAdd2DPoint(cx, cy, false);
    var D = illustration.fLazyAdd2DPoint(cx+dx, cy+dy, false);

    illustration.fAdd2DCirclePixelRadius(A, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(B, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    illustration.fAdd2DLine(A, B, BLACK_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd2DCirclePixelRadius(C, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(D, 4, 0.0, BLACK_COLOR, LIGHT_BLUE_COLOR, true);
    illustration.fAdd2DLine(C, D, BLACK_COLOR, 2, true, false, 1.0, 0.0);

    var line1 =illustration.fAdd2DLine(A, B, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(line1, [false]);
    var line2 =illustration.fAdd2DLine(C, D, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(line2, [false]);
    var animline = illustration.fAddAnimatedLine(line2, line1, 1000, 5, SAM_INTERPOLATION_SMOOTHSTEP, false);
    illustration.fSetAnimatedObjectVisibilityBooleans(animline, [false, true]);

    illustration.fAdd2DEquationNoPopLine(0, B, A, 1.0, 1.0);
    illustration.fAdd2DEquationNoPopLine(1, B, A, 0.0, 1.0);
    illustration.fAdd2DEquationNoPopLine(2, B, A, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(3, C, D, 0.0, 1.0);
    illustration.fAdd2DEquationNoPopLine(4, C, D, 1.0, 1.0);
    illustration.fAdd2DEquationNoPopLine(5, C, D, 0.6, 0.5);
}

//================================================================================
// The PARALLEL VECTOR canvas
//================================================================================
function fCH2_InitParallelVectorsCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("paralel_vectors_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -2.0, -1.1, +1.10, +0.9, false, -1.75, -1.5, 1.75, 1.5, 0.75);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var Bdelta = illustration.fLazyAdd2DPoint(+0.3, +1.5, true);
    var Bnorm  = illustration.fCreateNormalized2DVector(Bdelta);
    var A = illustration.fLazyAdd2DPoint(-1.4, -0.75, false);
    var B = illustration.fAdd2DVectors(A, Bdelta, true);
    var C = illustration.fLazyAdd2DPoint(-1.1, -0.75, true);
    var D = illustration.fAdd2DVectors(C, Bnorm, false);

    var Fdelta = illustration.fLazyAdd2DPoint(+0.3, +1.5, true);
    var Fnorm  = illustration.fCreateNormalized2DVector(Fdelta);
    var E = illustration.fLazyAdd2DPoint(0.0, -0.75, false);
    var F = illustration.fAdd2DVectors(E, Fdelta, true);
    var H = illustration.fLazyAdd2DPoint(0.50,  0.25, true);
    var G = illustration.fSub2DVectors(H, Fnorm, false);

    illustration.fAdd2DLine(A, B, GREEN_COLOR, 2, true, false, 6, 3);
    illustration.fAdd2DLine(C, D, GREEN_COLOR, 2, true, false, 6, 3);
    illustration.fAdd2DLine(E, F, RED_COLOR, 2, true, false, 6, 3);
    illustration.fAdd2DLine(H, G, RED_COLOR, 2, true, false, 6, 3);

    var pos = illustration.fLazyAdd2DPoint(-1.2, -0.85, false);
    illustration.fAddText(pos, pos, BLACK_COLOR, "方向相同", 0, "center", "middle");

    pos = illustration.fLazyAdd2DPoint(0.2, -0.85, false);
    illustration.fAddText(pos, pos, BLACK_COLOR, "方向相反", 0, "center", "middle");
}

//================================================================================
// The VECTOR ADD TRI canvas
//================================================================================
function fCH2_InitVectorAddTriCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("vector_add_tri_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -0.2, -0.2, +1.5, +0.9, false, -1.75, -1.5, 1.75, 1.5, 1.0);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var O  = illustration.fLazyAdd2DPoint(0,0,false);
    var U  = illustration.fLazyAdd2DPoint(0.8,0.1,true);
    var V  = illustration.fLazyAdd2DPoint(0.2,0.5,true);
    var UV = illustration.fAdd2DVectors(U, V, false);

    // The green arrow to animate; first position
    var Vline1 = illustration.fAdd2DLine(O, V, GREEN_COLOR, 2, true, false, 6, 3);
    // The origin point
    illustration.fSetVisibilityBooleans(Vline1, [true, false]);
    // The light-red arrow for u that stays behind. 
    illustration.fAdd2DLine(O, U, "rgba(200,0,0,0.5)", 2, true, false, 6, 3);
    // The light-green arrow for v that stays behind.
    var Vline3 = illustration.fAdd2DLine(O, V, "rgba(0,200,0,0.5)", 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Vline3, [false, true]);
    // The green arrow to animate; second position
    var Vline2 = illustration.fAdd2DLine(U, UV, GREEN_COLOR, 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Vline2, [false,false,true,true,false,false, false, true]);

    // The red arrow to animate; first position
    var Uline1 = illustration.fAdd2DLine(O, U, RED_COLOR, 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Uline1, [true, true, true, true, false]);
    // The red arrow to animate; second position
    var Uline2 = illustration.fAdd2DLine(V, UV, RED_COLOR, 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Uline2, [false, false, false, false, false, true]);

    // Blue arrow in its finished position
    var UVline = illustration.fAdd2DLine(O, UV, BLUE_COLOR, 3, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(UVline, [false, false, false, true, false, false, true]);
    // Blue arrow with size 0
    var UVline0 = illustration.fAdd2DLine(O, O, BLUE_COLOR, 3, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(UVline0, [false]);

    illustration.fAdd2DCirclePixelRadius(O, 4, 0, BLACK_COLOR, GRAY_COLOR, true);


    var u_plus_v_txt = illustration.fAdd2DEquationNoPopLine(0, O, UV, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(u_plus_v_txt,[false, false, false, true, false, false, true]);

    illustration.fAddComplexDisappearAnimated2DEquation(1, 2, 3, O, V, U, UV, 0.50, 1, 2000, 1, zero_offset, 1, 4);
    illustration.fAddComplexAnimated2DEquation(4, 5, 6, O, U, V, UV, 0.5, 0, 2000, 1, zero_offset, 4);

    var lonely_v_text = illustration.fAdd2DEquationNoPopLine(7, UV, U, 0.55, 1.0);
    illustration.fSetVisibilityBooleans(lonely_v_text,[false, false, false, false, false, false, false, true]);

    // animated lines
    var anim_line1 = illustration.fAddAnimatedLine(Vline1, Vline2, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line1, [false, true, false]);
    anim_line1 = illustration.fAddAnimatedLine(UVline0, UVline, 2000, -1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line1, [false, false, true, false, false, true, false]);
    anim_line1 = illustration.fAddAnimatedLine(Uline1, Uline2, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line1, [false, false, false, false, true, false]);
}

//================================================================================
// The VECTOR ADD TRI 3D canvas
//================================================================================
function fCH2_InitVectorAddTri3DCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("vector_add_tri_3D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -0.45, -0.3, +0.45, +0.3, false, -1.75, -1.40, 1.75, 1.5, 1.0);
    var camera = new SamCameraObj(canvas,new Vec3(0, 2.0, 6.2), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0);
    illustration.fSetupCameras([camera]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var obj;
    var P1 = illustration.fLazyAdd3DPoint(-2, 0.0, -2, false);
    var P2 = illustration.fLazyAdd3DPoint(+2, 0.0, -2, false);
    var P3 = illustration.fLazyAdd3DPoint(+2, 0.0, +2, false);
    var P4 = illustration.fLazyAdd3DPoint(-2, 0.0, +2, false);


    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var zero = illustration.fAdd1DPoint(0.0, false);
    var O  = illustration.fLazyAdd3DPoint(0,0,0,false);
    var U  = illustration.fLazyAdd3DPoint(1.2,0.8,0.0,true);
    var V  = illustration.fLazyAdd3DPoint(-0.2,0.8,0.0,true);
    var UV = illustration.fAdd3DVectors(U, V, false);

    var Uc  = illustration.fGet1DIndicesFrom3DPoint(U);
    var Vc  = illustration.fGet1DIndicesFrom3DPoint(V);
    var UVc = illustration.fGet1DIndicesFrom3DPoint(UV);

    var Up  = illustration.fAdd3DPoint(Uc.x, zero, Uc.z);
    var Vp  = illustration.fAdd3DPoint(Vc.x, zero, Vc.z);
    var UVp = illustration.fAdd3DPoint(UVc.x, zero, UVc.z);

    // draw ground plane
    illustration.fAdd3DPolygonDepthCueLines([P1,P2,P3,P4], 1.0, 3.0, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);


    // Moved these so they will not be drawn ontop of the vectors, which looks
    // weird when the drawing is rotated along the y-axis
    if(1)
    { 
        obj = illustration.fAdd3DCirclePixelRadius(Up, 3, 0, BLACK_COLOR, GRAY_COLOR, true);
        illustration.fSetVisibilityBooleans(obj,[false, false, false, false, true]);
        obj = illustration.fAdd3DCirclePixelRadius(Vp, 3, 0, BLACK_COLOR, GRAY_COLOR, true);
        illustration.fSetVisibilityBooleans(obj,[false, false, false, false, true]);
        obj = illustration.fAdd3DCirclePixelRadius(UVp, 3, 0, BLACK_COLOR, GRAY_COLOR, true);
        illustration.fSetVisibilityBooleans(obj,[false, false, false, false, true]);
    }

    illustration.fAdd3DLine(O, U, RED_COLOR, 2, true, false, 6, 3);
    var Vline1 = illustration.fAdd3DLine(O, V, GREEN_COLOR, 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Vline1, [true, false]);
    var Vline3 = illustration.fAdd3DLine(O, V, "rgba(0,200,0,0.5)", 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Vline3, [false, true]);
    var Vline2 = illustration.fAdd3DLine(U, UV, GREEN_COLOR, 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Vline2, [false,false,true]);
    var UVline = illustration.fAdd3DLine(O, UV, BLUE_COLOR, 3, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(UVline, [false, false, false, true]);
    var UVline0 = illustration.fAdd3DLine(O, O, BLUE_COLOR, 3, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(UVline0, [false]);

    illustration.fAdd3DEquationNoPopLine(0, O, U, 0.5, 1.0);
    obj = illustration.fAdd3DEquationNoPopLine(1, O, UV, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj,[false, false, false, true]);

    var anim_line1 = illustration.fAddAnimated3DLine(Vline1, Vline2, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line1, [false, true, false]);
    anim_line1 = illustration.fAddAnimated3DLine(UVline0, UVline, 2000, -1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line1, [false, false, true, false]);
    illustration.fAddComplexAnimated3DEquation(2,3,4, O,V, U, UV, 0.50, 1.0, 2000, 1, 1);
    illustration.fAdd3DCirclePixelRadius(O, 4, 0, BLACK_COLOR, GRAY_COLOR, true);

    obj = illustration.fAdd3DLine(Up, U, GRAY_COLOR, 1, false, true, 6, 3);
    illustration.fSetVisibilityBooleans(obj,[false, false, false, false, true]);
    obj = illustration.fAdd3DLine(Vp, V, GRAY_COLOR, 1, false, true, 6, 3);
    illustration.fSetVisibilityBooleans(obj,[false, false, false, false, true]);
    obj = illustration.fAdd3DLine(UVp, UV, GRAY_COLOR, 1, false, true, 6, 3);
    illustration.fSetVisibilityBooleans(obj,[false, false, false, false, true]);
}

//================================================================================
// The BOX 3D canvas
//================================================================================
function fCh02_InitBox3D(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("box_3D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -0.45, -0.3, +0.45, +0.3, false, -1.75, -1.40, 1.75, 1.5, 1.0);
    var camera = new SamCameraObj(canvas,new Vec3(2.0, 1.2, 3.2), new Vec3(0.0, 1.0, 0.0), new Vec3(0.5, 0.5, 0.5), 1.0);
    illustration.fSetupCameras([camera]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);


    var e1x = illustration.fAdd1DPoint(1.0, true);
    var e1y = illustration.fAdd1DPoint(0.0, false);
    var e1z = illustration.fAdd1DPoint(0.0, false);
    var e2x = illustration.fAdd1DPoint(0.0, false);
    var e2y = illustration.fAdd1DPoint(1.0, true);
    var e2z = illustration.fAdd1DPoint(0.0, false);
    var e3x = illustration.fAdd1DPoint(0.0, false);
    var e3y = illustration.fAdd1DPoint(0.0, false);
    var e3z = illustration.fAdd1DPoint(1.0, true);

    var E1   = illustration.fAdd3DPoint(e1x, e1y, e1z);
    var E2   = illustration.fAdd3DPoint(e2x, e2y, e2z);
    var E3   = illustration.fAdd3DPoint(e3x, e3y, e3z);
    var E1E3 = illustration.fAdd3DVectors(E1, E3, false);

    var E3E2 = illustration.fAdd3DVectors(E3, E2, false);
    var E1E2 = illustration.fAdd3DVectors(E1, E2, false);

    var E3E1E2 = illustration.fAdd3DVectors(E1E3, E2, false);

    var obj;
    var O  = illustration.fLazyAdd3DPoint(0,0,0,false);

    illustration.fAdd3DLine(O, E1, RED_COLOR, 4, true, false, 6, 3);
    illustration.fAdd3DLine(O, E2, GREEN_COLOR, 4, true, false, 6, 3);
    illustration.fAdd3DLine(O, E3, BLUE_COLOR, 4, true, false, 6, 3);

    obj = illustration.fAdd3DLine(E3, E1E3, LIGHT_RED_COLOR, 2, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd3DLine(E1, E1E3, LIGHT_BLUE_COLOR, 2, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, true]);

    obj = illustration.fAdd3DLine(E1, E1E2, LIGHT_GREEN_COLOR, 2, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);
    obj = illustration.fAdd3DLine(E3, E3E2, LIGHT_GREEN_COLOR, 2, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);
    obj = illustration.fAdd3DLine(E1E3, E3E1E2, LIGHT_GREEN_COLOR, 2, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);


    obj = illustration.fAdd3DLine(E2, E1E2, LIGHT_RED_COLOR, 2, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
    obj = illustration.fAdd3DLine(E3E2, E3E1E2, LIGHT_RED_COLOR, 2, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);

    obj = illustration.fAdd3DLine(E2, E3E2, LIGHT_BLUE_COLOR, 2, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
    obj = illustration.fAdd3DLine(E1E2, E3E1E2, LIGHT_BLUE_COLOR, 2, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
}

//================================================================================
// The BOX 3D canvas
//================================================================================
function fCh02_InitBox3DAnaglyph(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("box_3D_anaglyph_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -0.45, -0.3, +0.45, +0.3, false, -1.75, -1.40, 1.75, 1.5, 1.0);
    var camera;
    var deltax, deltaz, disparity;
    /*
    if(0)
    { 
        // Toed in cameras, hard to get right
        var fx = 0.5;
        var fz = 0.5;
        deltax = 1.5;
        deltaz = 2.7;
        var radius = Math.sqrt((deltax*deltax) + (deltaz*deltaz));
        disparity = 0.3;
        var newdeltax = deltax + disparity;
        var newdeltaz = Math.sqrt(radius*radius - newdeltax*newdeltax);
        var newcamposx = fx + newdeltax;
        var newcamposz = fz + newdeltaz;
    //    camera = new SamCameraObj(canvas,new Vec3(camposx, 1.2, camposz), new Vec3(0.0, 1.0, 0.0), new Vec3(fx, 0.5, fz), 1.0);
        //camera = new SamCameraObj(canvas,new Vec3(newcamposx, 1.2, newcamposz), new Vec3(0.0, 1.0, 0.0), new Vec3(fx, 0.5, fz), 1.0);
    }
    */

    var lookatx = 0.5;
    var lookatz = 0.5;
    deltax = 1.5;
    deltaz = 2.7;
    disparity = 0.1;

    var disp_x = disparity / Math.sqrt(1 + (deltax/deltaz)*(deltax/deltaz));
    var disp_z = disparity / Math.sqrt(1 + (deltaz/deltax)*(deltaz/deltax));
    var newlookatx = lookatx + disp_x;
    var newlookatz = lookatz - disp_z;
    var newCamPosx = newlookatx + deltax;
    var newCamPosz = newlookatz + deltaz;

//   camera = new SamCameraObj(canvas,new Vec3(camPosx, 1.2, camPosz), new Vec3(0.0, 1.0, 0.0), new Vec3(lookatx, 0.5, lookatz), 1.0);
    camera = new SamCameraObj(canvas,new Vec3(newCamPosx, 1.2, newCamPosz), new Vec3(0.0, 1.0, 0.0), new Vec3(newlookatx, 0.5, newlookatz), 1.0);

    illustration.fSetupCameras([camera]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    const DARK_GRAY_SOLID_COLOR =  "rgb(100,100,100)";

    var e1x = illustration.fAdd1DPoint(1.0, true);
    var e1y = illustration.fAdd1DPoint(0.0, false);
    var e1z = illustration.fAdd1DPoint(0.0, false);
    var e2x = illustration.fAdd1DPoint(0.0, false);
    var e2y = illustration.fAdd1DPoint(1.0, true);
    var e2z = illustration.fAdd1DPoint(0.0, false);
    var e3x = illustration.fAdd1DPoint(0.0, false);
    var e3y = illustration.fAdd1DPoint(0.0, false);
    var e3z = illustration.fAdd1DPoint(1.0, true);

    var E1   = illustration.fAdd3DPoint(e1x, e1y, e1z);
    var E2   = illustration.fAdd3DPoint(e2x, e2y, e2z);
    var E3   = illustration.fAdd3DPoint(e3x, e3y, e3z);
    var E1E3 = illustration.fAdd3DVectors(E1, E3, false);

    var E3E2 = illustration.fAdd3DVectors(E3, E2, false);
    var E1E2 = illustration.fAdd3DVectors(E1, E2, false);

    var E3E1E2 = illustration.fAdd3DVectors(E1E3, E2, false);

    var obj;
    var O  = illustration.fLazyAdd3DPoint(0,0,0,false);

    illustration.fAdd3DLine(O, E1, DARK_GRAY_SOLID_COLOR, 6, true, false, 6, 3);
    illustration.fAdd3DLine(O, E2, DARK_GRAY_SOLID_COLOR, 6, true, false, 6, 3);
    illustration.fAdd3DLine(O, E3, DARK_GRAY_SOLID_COLOR, 6, true, false, 6, 3);

    obj = illustration.fAdd3DLine(E3, E1E3, DARK_GRAY_SOLID_COLOR, 6, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd3DLine(E1, E1E3, DARK_GRAY_SOLID_COLOR, 6, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, true]);

    obj = illustration.fAdd3DLine(E1, E1E2, DARK_GRAY_SOLID_COLOR, 6, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);
    obj = illustration.fAdd3DLine(E3, E3E2, DARK_GRAY_SOLID_COLOR, 6, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);
    obj = illustration.fAdd3DLine(E1E3, E3E1E2, DARK_GRAY_SOLID_COLOR, 6, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);

    obj = illustration.fAdd3DLine(E2, E1E2, DARK_GRAY_SOLID_COLOR, 6, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
    obj = illustration.fAdd3DLine(E3E2, E3E1E2, DARK_GRAY_SOLID_COLOR, 6, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);

    obj = illustration.fAdd3DLine(E2, E3E2, DARK_GRAY_SOLID_COLOR, 6, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
    obj = illustration.fAdd3DLine(E1E2, E3E1E2, DARK_GRAY_SOLID_COLOR, 6, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
}


//================================================================================
// The VECTOR DISTRIBUTIVITY 3D canvas
//================================================================================
function fCH2_InitVectorDistributivity3DCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("vector_distributivity_3D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -0.45, -0.3, +0.45, +0.3, false, -1.75, -1.40, 1.75, 1.5, 1.0);
    var camera = new SamCameraObj(canvas,new Vec3(0, 2.0, 6.2), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0);
    illustration.fSetupCameras([camera]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var k = illustration.fAdd1DPoint(1.5, false);                  // this is the scale factor!
    canvas.mSamObj.mSliderConnectedTo1DPointIdx[0]  = k;               // this is how we connect the "slider" to a 1D-value...

    var obj;
    var P1 = illustration.fLazyAdd3DPoint(-2, 0.0, -2, false);
    var P2 = illustration.fLazyAdd3DPoint(+2, 0.0, -2, false);
    var P3 = illustration.fLazyAdd3DPoint(+2, 0.0, +2, false);
    var P4 = illustration.fLazyAdd3DPoint(-2, 0.0, +2, false);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var O  = illustration.fLazyAdd3DPoint(0,0,0,false);
    var U  = illustration.fLazyAdd3DPoint(1.0,0.2,0.0,true);
    var UV  = illustration.fLazyAdd3DPoint(0.8,1.0,0.3,true);   // let's have the user move the U+V instead

    var kU  = illustration.fScalar3DMult(U, k, false);
    var kUV  = illustration.fScalar3DMult(UV, k, false);

    // draw ground plane
    illustration.fAdd3DPolygonDepthCueLines([P1,P2,P3,P4], 1.0, 3.0, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);

    illustration.fAdd3DLine(O, U, RED_COLOR, 3, true, false, 6, 3);
    illustration.fAdd3DLine(U, UV, GREEN_COLOR, 3, true, false, 6, 3);
    illustration.fAdd3DLine(O, UV, BLUE_COLOR, 3, true, false, 6, 3);

    obj = illustration.fAdd3DLine(O, kU, LIGHT_RED_COLOR, 1, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd3DLine(kU, kUV, LIGHT_GREEN_COLOR, 1, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);
    obj = illustration.fAdd3DLine(O, kUV, LIGHT_BLUE_COLOR, 1, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);

    illustration.fAdd3DEquationNoPopLine(1, O, U, 0.5, 1.0);
    illustration.fAdd3DEquationNoPopLine(2, U, UV, 0.5, 1.0);
    illustration.fAdd3DEquationNoPopLine(3, UV, O, 0.5, 1.0);

    obj = illustration.fAdd3DEquationNoPopLine(4, O, kU, 0.8, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);

    obj = illustration.fAdd3DEquationNoPopLine(5, kU, kUV, 0.6, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);
    obj = illustration.fAdd3DEquationNoPopLine(6, kUV, O, 0.2, 1.0);

    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);

    illustration.fAdd3DPixelEquationAtVectorEndPoint(7, UV, O, 1.0);

    obj = illustration.fAdd3DPixelEquationAtVectorEndPoint(8, UV, U, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
    obj = illustration.fAdd3DPixelEquationAtVectorEndPoint(9, O, kU, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
    obj = illustration.fAdd3DPixelEquationAtVectorEndPoint(10, U, UV, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);

    obj = illustration.fAdd3DPixelEquationAtVectorEndPoint(11, O, kUV, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
    illustration.fAdd3DCirclePixelRadius(O, 4, 0, BLACK_COLOR, GRAY_COLOR, true);

    var d_offset = illustration.fLazyAdd2DPoint(-2,-2);
    var kpos = illustration.fLazyAdd2DPoint(0.0,-0.275, false);
    illustration.fAddPixelEquation(kpos, kpos, d_offset, 0, "right", "bottom");
    illustration.fAddText(kpos, kpos, BLACK_COLOR, [k],2, "left", "bottom");
}

//================================================================================
// The VECTOR ADD PARALLELOGRAM canvas
//================================================================================
function fCH2_InitVectorAddParallelogramCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("vector_add_parallelogram_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.2, -0.2, +1.5, +0.9, false, -1.75, -1.5, 1.75, 1.5, 0.60);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var O   = illustration.fLazyAdd2DPoint(0,0,false);
    var U   = illustration.fLazyAdd2DPoint(0.8,0.1,true);
    var V   = illustration.fLazyAdd2DPoint(0.2,0.5,true);
    var UV  = illustration.fAdd2DVectors(U, V, false);

    var obj;
    var Uline1 = illustration.fAdd2DLine(O, U, RED_COLOR, 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Uline1, [true, true, false]);
    var Uline3 = illustration.fAdd2DLine(O, U, "rgba(200,0,0,0.5)", 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Uline3, [false, false, true]);
    var Uline2 = illustration.fAdd2DLine(V, UV, RED_COLOR, 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Uline2, [false,false,false,true]);

    var Vline1 = illustration.fAdd2DLine(O, V, GREEN_COLOR, 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Vline1, [true, false]);
    var Vline3 = illustration.fAdd2DLine(O, V, "rgba(0,200,0,0.5)", 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Vline3, [false, true]);
    var Vline2 = illustration.fAdd2DLine(U, UV, GREEN_COLOR, 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Vline2, [false,false,true]);

    var UVline = illustration.fAdd2DLine(O, UV, BLUE_COLOR, 3, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(UVline, [false, false, false, false, true]);
    var UVline0= illustration.fAdd2DLine(O, O, BLUE_COLOR, 3, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(UVline0, [false]);

    illustration.fAdd2DCirclePixelRadius(O, 4, 0, BLACK_COLOR, GRAY_COLOR, true);

    var text_pos;
    text_pos = illustration.fCreateTextOffsetPoints(O, UV, 0.45, 1);
    obj = illustration.fAddPixelEquation(text_pos.mean2D_idx, text_pos.quad2D_idx, zero_offset, 0, "wrt_to_text_point", "wrt_to_text_point");
    illustration.fSetVisibilityBooleans(obj, [false, false, false, false, true]);

    // setup animated text...
    illustration.fAddComplexAnimated2DEquation(4,5,6, O,V, U, UV, 0.40, 1, 2000, 1, zero_offset, 1);
    illustration.fAddComplexAnimated2DEquation(1,2,3, O,U, V, UV, 0.45, 1, 2000, 1, zero_offset, 2);

    // animated lines
    var anim_line = illustration.fAddAnimatedLine(Vline1, Vline2, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line, [false, true, false]);
    anim_line = illustration.fAddAnimatedLine(Uline1, Uline2, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line, [false, false, true, false]);
    anim_line = illustration.fAddAnimatedLine(UVline0, UVline, 2000, -1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line, [false, false, false,  true, false]);
}

//================================================================================
// The VECTOR SUBTRACTION canvas
//================================================================================
function fCH2_InitVectorSubtraction2Canvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("vector_subtraction2_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -1.0, -0.6, +1.0, +0.6, false, -1.75, -1.5, 1.75, 1.5, 1.0);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var O  = illustration.fLazyAdd2DPoint(0,0,false);
    var O2 = illustration.fLazyAdd2DPoint(0,0,false);
    var U  = illustration.fLazyAdd2DPoint(0.7,0.3,true);
    var V  = illustration.fLazyAdd2DPoint(-0.1,0.4,true);
    var m1  = illustration.fAdd1DPoint(-1, false);
    var U_coords = illustration.fGet1DIndicesFrom2DPoint(U);
    var V_coords = illustration.fGet1DIndicesFrom2DPoint(V);
    var mvx = illustration.fAddFunctionOfTwo1DPoints(V_coords.x, m1, SAM_FUNC_MUL, false);
    var mvy = illustration.fAddFunctionOfTwo1DPoints(V_coords.y, m1, SAM_FUNC_MUL, false);
    var mV  = illustration.fAdd2DPoint(mvx, mvy);
    var umvx = illustration.fAddFunctionOfTwo1DPoints(mvx, U_coords.x, SAM_FUNC_ADD, false);
    var umvy = illustration.fAddFunctionOfTwo1DPoints(mvy, U_coords.y, SAM_FUNC_ADD, false);
    var UmV  = illustration.fAdd2DPoint(umvx, umvy);

    illustration.fAdd2DLine(O, U, RED_COLOR, 2, true, false, 6, 3);
    var Vline1 = illustration.fAdd2DLine(O, V, GREEN_COLOR, 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Vline1, [true]);
    var Vline2 = illustration.fAdd2DLine(O, mV, LIGHT_GREEN_COLOR, 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Vline2, [false, false, true]);
    var Vline3 = illustration.fAdd2DLine(U, UmV, LIGHT_GREEN_COLOR, 2, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(Vline3, [false, false, false, true]);
    var UVline1 = illustration.fAdd2DLine(O, UmV, BLUE_COLOR, 3, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(UVline1, [false, false, false, false, true]);
    var UVline0 = illustration.fAdd2DLine(O, O2, BLUE_COLOR, 3, true, false, 6, 3);
    var UVline2 = illustration.fAdd2DLine(V, U, LIGHT_BLUE_COLOR, 3, true, false, 6, 3);
    illustration.fSetVisibilityBooleans(UVline2, [false, false, false, false, false, false]);

    illustration.fAdd2DEquationNoPopLine(0, U, O, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(1, O, V, 0.5, 1.0);

    var ca = illustration.fAddComplexAnimated2DEquation(2,3,4, O,mV, U, UmV, 0.5, 0, 2000, 1, zero_offset, 2);
    illustration.fSetVisibilityBooleans(ca.start_id, [false, true]);

    ca = illustration.fAddComplexAnimated2DEquation(5,6,7, O,UmV, V, U, 0.5, 0, 2000, 1, zero_offset, 5);
    illustration.fSetVisibilityBooleans(ca.start_id, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(ca.end_id, [false]);
    illustration.fSetAnimatedObjectVisibilityBooleans(ca.anim_id, [false, false, false, false, false, true]);

    var anim_line = illustration.fAddAnimatedLine(Vline1, Vline2, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line, [false, true, false]);
    anim_line = illustration.fAddAnimatedLine(Vline2, Vline3, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line, [false, false, true, false]);
    anim_line = illustration.fAddAnimatedLine(UVline0, UVline1, 2000, -1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line, [false, false, false, true, false]);
    anim_line = illustration.fAddAnimatedLine(UVline1, UVline2, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(anim_line, [false, false, false, false, false, true]);
    illustration.fAdd2DCirclePixelRadius(O, 4, 0, BLACK_COLOR, GRAY_COLOR, true);
}


//================================================================================
// The CREATE A VECTOR FROM A POINT canvas
//================================================================================
function fCH2_InitPointToVectorCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("point_to_vector_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.875, -1.625, +1.875, +1.625, true, -1.75, -1.5, 1.75, 1.5, 1.0);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.5;
    illustration.mSquareSize = 0.25;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var idx1D_00 = illustration.fAdd1DPoint(0, false);                  						        // idx = 0
    var idx1D_01 = illustration.fAdd1DPoint(0, false);                  						        // idx = 1
    var idx1D_02 = illustration.fAdd1DPoint(+0.75, true);               						        // idx = 2
    var idx1D_03 = illustration.fAdd1DPoint(+0.25, true);                  					            // idx = 3
    var idx1D_05 = illustration.fAdd1DPoint(0.05,false);                                                                // idx = 5 -- used for -SIGN(A)*B
    var idx1D_08 = illustration.fAddFunctionOfTwo1DPoints(idx1D_02, idx1D_05, SAM_FUNC_SIGN_OF_A_TIMES_B, false);       // idx = 8
    var idx1D_09 = illustration.fAddFunctionOfTwo1DPoints(idx1D_02, idx1D_08, SAM_FUNC_ADD, false);                     // idx = 9
    var idx2D_00 = illustration.fAdd2DPoint(idx1D_00, idx1D_01);                						      	        // point idx = 0
    var idx2D_01 = illustration.fAdd2DPoint(idx1D_02, idx1D_03);                      						        // point idx = 1
    var idx2D_04 = illustration.fAdd2DPoint(idx1D_09, idx1D_03);                                                      // point idx = 4

    var idxobj_00 = illustration.fAdd2DLine(idx2D_00, idx2D_01, "rgb(0,0,200)", 2, true, false, 1.0, 0.0);		        // 0: line/arrow point idx 0 to point idx 1
    illustration.fSetVisibilityBooleans(idxobj_00, [false, false, false, false, true]);

    illustration.fAdd2DCirclePixelRadius(idx2D_01, 6.0, 0.0, BLACK_COLOR, "rgba(100,100,100,0.5)", true);                                        // 1:

    var idxobj_02 = illustration.fAdd2DLine(idx2D_00, idx2D_00, "rgb(0,0,200)", 2, true, false, 1.0, 0.0);                                  // 2: dummy line used for growing arrow from nothing to full arrow
    illustration.fSetVisibilityBooleans(idxobj_02, [false]);

    var idxobj_03 = illustration.fAddText(idx2D_04, idx2D_04, "rgb(100,100,100)", ["(",2,",",3,")"], 3, "wrt_to_text_point", "wrt_to_text_point");    // 5:
    illustration.fSetVisibilityBooleans(idxobj_03, [false, false, false, true]);

    // add orthogonal coordinate lines with text for the vector
    var ortho_idxs_00 = illustration.fAddOrthogonalCoordinateLine(idx2D_01, "X-axis", 0.25, "rgb(170,170,170)", true, true, 2);
    illustration.fSetVisibilityBooleans(ortho_idxs_00.line_idx, [false, true]);
    illustration.fSetVisibilityBooleans(ortho_idxs_00.text_idx, [false, true]);
    var ortho_idxs_01 = illustration.fAddOrthogonalCoordinateLine(idx2D_01, "Y-axis", 0.25, "rgb(170,170,170)", true, true, 2);
    illustration.fSetVisibilityBooleans(ortho_idxs_01.line_idx, [false, false, true]);
    illustration.fSetVisibilityBooleans(ortho_idxs_01.text_idx, [false, false, true]);


    var idxanim_00 = illustration.fAddAnimatedLine(idxobj_02, idxobj_00, 1000, -1, SAM_INTERPOLATION_SMOOTHSTEP, false);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_00, [false, false, false, true, false]);
}

//================================================================================
// The ONE DIM COORD canvas
//================================================================================
function fCH2_InitOneDimCoordCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("one_dim_coord_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -0.5, -0.3, +2.0, +0.3, false, -1.5, -0.5, 1.5, 0.5, 0.56);
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;

    var delta = illustration.fLazyAdd2DPoint(0.0, -4);
    var vx = illustration.fAdd1DPoint(1.5, true);
    var vy = illustration.fAdd1DPoint(0.0, false);
    var V  = illustration.fAdd2DPoint(vx, vy);
    var O = illustration.fLazyAdd2DPoint(0,0, false);
    var E = illustration.fLazyAdd2DPoint(1.0, 0.0, false);
    var mX = illustration.fLazyAdd2DPoint(-2,0, false);
    var pX = illustration.fLazyAdd2DPoint(+2,0, false);
    illustration.fAdd2DCirclePixelRadius(O, 4, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd2DLine(O, E, BLACK_COLOR, 4, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(mX, pX, BLACK_COLOR, 1, false, true, 6, 3);
    illustration.fAdd2DLine(O, V, RED_COLOR, 2, true, false, 6, 3);

    illustration.fAdd2DEquationNoPopLine(0, O, E, 0.5, 1.0);
    illustration.fAddPixelEquation(V, V, delta, 1, "center", "top");
}

//================================================================================
// The TWO DIM COORD canvas
//================================================================================
function fCH2_InitTwoDimCoordCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("two_dim_coord_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -0.5, -0.3, +2.0, +1.2, false, -1.5, -0.5, 1.5, 0.5, 0.75);
    illustration.fSetupSimple2DEventListeners();
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetVideoLink(video_link_string);

    var vx = illustration.fAdd1DPoint(1.6, true);
    var vy = illustration.fAdd1DPoint(1.0, true);
    var V  = illustration.fAdd2DPoint(vx, vy);
    var O = illustration.fLazyAdd2DPoint(0,0, false);
    var E1 = illustration.fLazyAdd2DPoint(1.0, 0.0, true);
    var E2 = illustration.fLazyAdd2DPoint(0.2, 0.5, true);

    var pfactor = illustration.fAdd1DPoint(5.0, false);
    var mfactor = illustration.fAdd1DPoint(-5.0, false);
    var mX = illustration.fScalarMult2DVector(mfactor, E1, false);
    var pX = illustration.fScalarMult2DVector(pfactor, E1, false);
    var mY = illustration.fScalarMult2DVector(mfactor, E2, false);
    var pY = illustration.fScalarMult2DVector(pfactor, E2, false);

    illustration.fAdd2DCirclePixelRadius(O, 5, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd2DLine(O, E1, BLACK_COLOR, 4, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(O, E2, BLACK_COLOR, 4, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(mX, pX, BLACK_COLOR, 1, false, true, 6, 3);
    illustration.fAdd2DLine(mY, pY, BLACK_COLOR, 1, false, true, 6, 3);
    illustration.fAdd2DLine(O, V, RED_COLOR, 2, true, false, 6, 3);

    var P2 = illustration.fIntersect2DLines(V, E1, O, E2);
    var P1 = illustration.fIntersect2DLines(V, E2, O, E1);
    illustration.fAdd2DLine(V, P1, GRAY_COLOR, 1, false, true, 6, 3);
    illustration.fAdd2DLine(V, P2, GRAY_COLOR, 1, false, true, 6, 3);

    illustration.fAdd2DCirclePixelRadius(P1, 3, 0.0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(P2, 3, 0.0, BLACK_COLOR, GRAY_COLOR, true);

    illustration.fAdd2DEquationNoPopLine(0, O, E1, 0.5, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, O, V, 1.0);
    illustration.fAdd2DEquationNoPopLine(2, E2, O, 0.5, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(3, V, O, 1.0);
    illustration.fAdd2DEquationNoPopLine(4, O, P1, 1.0, 1.0);
    illustration.fAdd2DEquationNoPopLine(5, P2, O, 0.0, 1.0);
}

//================================================================================
// The PLANE 3D canvas
//================================================================================
function fCH2_InitThreeDimCoord3DCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("three_dim_coord_3D_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -0.377, -0.3, +0.377, +0.275, false, -1.75, -1.40, 1.75, 1.5, 1.0);

    var camera = new SamCameraObj(canvas,new Vec3(7.0, 5.0, 7.0), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0);
    illustration.fSetupCameras([camera]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);


    // The origin is the point in the figure marked O, not (0,0,0)
    var Origin  = illustration.fLazyAdd3DPoint(-1.5, 0.0, 1.5, false);
    // This is England. No, this is the vector E1. 
    var E1 = illustration.fLazyAdd3DPoint(1.5, 0.0, 0.0, false);
    // This is the point where the tip of e1 lies: (This means e1 = (1.5, 0, 0)
    var E1_tip_point = illustration.fAdd3DVectors(Origin, E1, false);

    // This is the vector from O to where the lower dashed line changes direction.
    var E1t1 = illustration.fLazyAdd3DPoint(2.5, 0.0, 0.0, false);
    // This is the point where the lower dashed line changes direction.
    var E1t1_tip_point = illustration.fAdd3DVectors(Origin, E1t1, false);

    // This is the vector E2. 
    var E2 = illustration.fLazyAdd3DPoint(0.5, 0.0, -1.5, false);
    // This is the point where E2 ends
    var E2_tip_point = illustration.fAdd3DVectors(Origin, E2, false);
    // This is the vector from O to where the upper dashed line changes direction
    var E2t2 = illustration.fLazyAdd3DPoint(-0.6666667+1.5, 0.0, -2.5, false);
    // This is the point where the upper dashed line changes direction
    var E2t2_tip_point = illustration.fAdd3DVectors(Origin, E2t2, false);
    
    // This is the E3 vector:
    var E3 = illustration.fLazyAdd3DPoint(-0.5, 1.0, 0.5, false);
    var E3_tip_point = illustration.fAdd3DVectors(Origin, E3, false);

    // This is the projection of the point P onto the plane spanned by e1 and e2
    var P12_point = illustration.fLazyAdd3DPoint(-0.66666667+2.5, 0.0, -1.0, false);

    var longE3 = illustration.fAdd3DVectors(E3, E3, false);
    var longerE3 = illustration.fAdd3DVectors(longE3, longE3, false);
    var farAway = illustration.fSub3DVectors(P12_point, longerE3, false);

    // This is the point P.
    var P_point =  illustration.fLazyAdd3DPoint(-0.66666667+1.25, 2.5, 0.25, false);

    var other_E3_tail_point = illustration.fSub3DVectors(P_point, E3, false);
    var other_E3_tip_point = illustration.fAdd3DVectors(P12_point, E3, false);
 
    var p1_idx = illustration.fLazyAdd3DPoint(-2.3, 0.0, -2.3, false);
    var p2_idx = illustration.fLazyAdd3DPoint(+2.3, 0.0, -2.3, false);
    var p3_idx = illustration.fLazyAdd3DPoint(+2.3, 0.0, +2.3, false);
    var p4_idx = illustration.fLazyAdd3DPoint(-2.3, 0.0, +2.3, false);

    var obj;
    var ani;
    var toFarAwaySolid = illustration.fAdd3DLine(P12_point, farAway, "rgba(0, 0, 0, 1.0)", 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(toFarAwaySolid, [false, false, false, false, true]);
    var toFarAwayTransparent = illustration.fAdd3DLine(P12_point, farAway, "rgba(0, 0, 0, 0.0)", 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(toFarAwayTransparent, [false]);
    ani = illustration.fAddAnimated3DLine(toFarAwayTransparent, toFarAwaySolid, 4000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(ani, [false, false, false, true, false]);

    var plane = illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 2.5, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);
    illustration.fSetVisibilityBooleans(plane, [false, true]);

    illustration.fAdd3DLine(Origin, E1_tip_point, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd3DLine(Origin, E2_tip_point, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    var E3_obj = illustration.fAdd3DLine(Origin, E3_tip_point, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);

    var dashed_lower1 = illustration.fAdd3DLine(E1t1_tip_point, E1_tip_point, BLACK_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(dashed_lower1, [false, false, false, false, false, true]);
    var dashed_lower2 = illustration.fAdd3DLine(P12_point, E1t1_tip_point, BLACK_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(dashed_lower2, [false, false, false, false, false, true]);

    var dashed_upper1 = illustration.fAdd3DLine(E2t2_tip_point, E2_tip_point, BLACK_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(dashed_upper1, [false, false, false, false, false, true]);
    var dashed_upper2 = illustration.fAdd3DLine(P12_point, E2t2_tip_point, BLACK_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(dashed_upper2, [false, false, false, false, false, true]);
    illustration.fAdd3DCirclePixelRadius(Origin, 3, 0.0, BLACK_COLOR, HIGHLIGHT_VECTOR_COLOR, true);

    var E3_copy = illustration.fAdd3DLine(other_E3_tail_point, P_point, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(E3_copy, [false]);
    var other_E3_copy = illustration.fAdd3DLine(P12_point, other_E3_tip_point, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(other_E3_copy, [false, false, false, false, false, false, true, false]);


    // Animated line from e3 to P
    ani = illustration.fAddAnimated3DLine(E3_obj, E3_copy, 2000, 3, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(ani, [false, false, false, true, false]);
    
    obj = illustration.fAdd3DCirclePixelRadius(P_point, 3, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);

    obj = illustration.fAdd3DCirclePixelRadius(P12_point, 3, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, false, true]);

    var linePtoP12solid = illustration.fAdd3DLine(P_point, P12_point, "rgba(0, 0, 0, 1.0)", 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(linePtoP12solid, [false, false, false, false, true]);
    var linePtoP12transparent = illustration.fAdd3DLine(P_point, P12_point, "rgba(0, 0, 0, 0.0)", 1, false, true, 6.0, 3.0);
    illustration.fSetVisibilityBooleans(linePtoP12transparent, [false]);
    ani = illustration.fAddAnimated3DLine(linePtoP12transparent, linePtoP12solid, 4000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(ani, [false, false, false, true, false]);

    illustration.fAdd3DEquationNoPopLine(2, Origin, E1_tip_point, 0.5, 1.0);
    illustration.fAdd3DEquationNoPopLine(3, E2_tip_point, Origin, 0.5, 1.0);
    illustration.fAdd3DEquationNoPopLine(4, Origin, E3_tip_point, 0.5, 1.0);

    var zero = illustration.fLazyAdd3DPoint(0,0,0,false);
    var pi_factor  = illustration.fAdd1DPoint(0.7, false);
    var pi_vec_idx = illustration.fScalar3DMult(p3_idx, pi_factor, false);

    illustration.fAdd3DPixelEquationAtVectorEndPoint(0, P12_point, Origin, 1.0);
    obj = illustration.fAdd3DPixelEquationAtVectorEndPoint(1, Origin, P12_point, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, false, true]);
    obj = illustration.fAdd3DPixelEquationAtVectorEndPoint(5, P12_point, P_point, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);
    obj = illustration.fAdd3DPixelEquationAtVectorEndPoint(6, zero, pi_vec_idx, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
}


//================================================================================
// The PLANE 3D canvas
//================================================================================
function fCH2_InitThreeDimCoord3DAnaglyphCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("three_dim_coord_3D_anaglyph_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    var sf = 1.0/4.0; // size factor

    illustration = new SamIllustration3DObj(canvas, -0.377*sf, -0.3*sf, +0.377*sf, +0.275*sf, false, -1.75, -1.40, 1.75, 1.5, 1.0);
    illustration.fSetVideoLink(video_link_string);

    // Since this is an anaglyph, it has two hidden canvases also, left and right. 
    illustration.mIsAnaglyph = 1;
    // We need two more canvases, one to render the left view, and one to render the right view. 
    illustration.mCanvasLeft = document.createElement("canvas");
    document.body.appendChild(illustration.mCanvasLeft);
    illustration.mCanvasRight = document.createElement("canvas");
    document.body.appendChild(illustration.mCanvasRight);

//    illustration.mCanvasLeft = document.getElementById("three_dim_coord_3D_anaglyph_left_canvas");
//    illustration.mCanvasRight = document.getElementById("three_dim_coord_3D_anaglyph_right_canvas");
    // If we use this the diagram comes into a nice position after the scroll-spin
//    var camera = new SamCameraObj(canvas,new Vec3(9.0, 5.0, 5.0), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0);

    // viewing distance is 40 cm = hypotenuse. y-position of cam = 5a, z-position = 7a 
    var a = 40/Math.sqrt(25+49);
    var camera = new SamCameraObj(canvas,new Vec3(0.0, 5.0*a, 7.0*a), new Vec3(0.0, 1.0, 0.0), new Vec3(0.0, 0.0, 0.0), 1.0);
    illustration.fSetupCameras([camera]);
    camera.fSetCameraMovementType(CAMERA_ONLY_XY_ROTATION);

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();

    // The real origin:
    var realOrigin = illustration.fLazyAdd3DPoint(0.0, 0.0, 0.0, false);

    // The origin is the point in the figure marked O, not (0,0,0)
    var Origin = illustration.fLazyAdd3DPoint(-1.5, 0.0, 1.5, false);
    // This is England. No, this is the vector E1. 
    var E1 = illustration.fLazyAdd3DPoint(1.5, 0.0, 0.0, false);
    // This is the point where the tip of e1 lies: (This means e1 = (1.5, 0, 0)
    var E1_tip_point = illustration.fAdd3DVectors(Origin, E1, false);

    // This is the vector from O to where the lower dashed line changes direction.
    var E1t1 = illustration.fLazyAdd3DPoint(2.5, 0.0, 0.0, false);
    // This is the point where the lower dashed line changes direction.
    var E1t1_tip_point = illustration.fAdd3DVectors(Origin, E1t1, false);

    // This is the vector E2. 
    var E2 = illustration.fLazyAdd3DPoint(0.5, 0.0, -1.5, false);
    // This is the point where E2 ends
    var E2_tip_point = illustration.fAdd3DVectors(Origin, E2, false);
    // This is the vector from O to where the upper dashed line changes direction
    var E2t2 = illustration.fLazyAdd3DPoint(-0.6666667+1.5, 0.0, -2.5, false);
    // This is the point where the upper dashed line changes direction
    var E2t2_tip_point = illustration.fAdd3DVectors(Origin, E2t2, false);
    
    // This is the E3 vector:
    var E3 = illustration.fLazyAdd3DPoint(-0.5, 1.0, 0.5, false);
    var E3_tip_point = illustration.fAdd3DVectors(Origin, E3, false);

    // This is the projection of the point P onto the plane spanned by e1 and e2
    var P12_point = illustration.fLazyAdd3DPoint(-0.66666667+2.5, 0.0, -1.0, false);

    var longE3 = illustration.fAdd3DVectors(E3, E3, false);
    var longerE3 = illustration.fAdd3DVectors(longE3, longE3, false);
    var farAway = illustration.fSub3DVectors(P12_point, longerE3, false);

    // This is the point P.
    var P_point =  illustration.fLazyAdd3DPoint(-0.66666667+1.25, 2.5, 0.25, false);

    var p1_idx = illustration.fLazyAdd3DPoint(-2.3, 0.0, -2.3, false);
    var p2_idx = illustration.fLazyAdd3DPoint(+2.3, 0.0, -2.3, false);
    var p3_idx = illustration.fLazyAdd3DPoint(+2.3, 0.0, +2.3, false);
    var p4_idx = illustration.fLazyAdd3DPoint(-2.3, 0.0, +2.3, false);

    illustration.fAdd3DLine(P12_point, farAway, "rgba(0, 0, 0, 1.0)", 1, false, true, 6.0, 3.0);
    illustration.fAdd3DPolygonDepthCueLines([p1_idx,p2_idx,p3_idx,p4_idx], 1.0, 2.5, PLANE_BORDER_COLOR, PLANE_COLOR_ALPHA, true);

    illustration.fAdd3DLine(Origin, E1_tip_point, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd3DLine(Origin, E2_tip_point, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);
    illustration.fAdd3DLine(Origin, E3_tip_point, HIGHLIGHT_VECTOR_COLOR, 2, true, false, 1.0, 0.0);

    illustration.fAdd3DLine(E1t1_tip_point, E1_tip_point, BLACK_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd3DLine(P12_point, E1t1_tip_point, BLACK_COLOR, 1, false, true, 6.0, 3.0);

    illustration.fAdd3DLine(E2t2_tip_point, E2_tip_point, BLACK_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd3DLine(P12_point, E2t2_tip_point, BLACK_COLOR, 1, false, true, 6.0, 3.0);
    illustration.fAdd3DCirclePixelRadius(Origin, 3, 0.0, BLACK_COLOR, HIGHLIGHT_VECTOR_COLOR, true);

    illustration.fAdd3DCirclePixelRadius(P_point, 3, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd3DCirclePixelRadius(P12_point, 3, 0.0, BLACK_COLOR, BLACK_COLOR, true);
    illustration.fAdd3DLine(P_point, P12_point, "rgba(0, 0, 0, 1.0)", 1, false, true, 6.0, 3.0);

    // Add real origin to the image.
    illustration.fAdd3DCirclePixelRadius(realOrigin, 3, 0.0, BLACK_COLOR, BLACK_COLOR, true);
}


function fCh02_addSierpinskiTri(illustration, A, B, C, recursion_depth, visibility_idx)
{
    if(recursion_depth == 0) return;
    recursion_depth--;

    var vispoly = [];
    var visline = [];
    for(var q=0; q<visibility_idx-1; q++)
    {
        vispoly.push(false);
        visline.push(false);
    }
    vispoly.push(true);
    visline.push(true);
    if(recursion_depth != 0) vispoly.push(false);

    var Acoords = illustration.fGet1DIndicesFrom2DPoint(A);
    var Bcoords = illustration.fGet1DIndicesFrom2DPoint(B);
    var Ccoords = illustration.fGet1DIndicesFrom2DPoint(C);
    var abx = illustration.fAddFunctionOfTwo1DPoints(Acoords.x, Bcoords.x, SAM_FUNC_MEAN, false);
    var aby = illustration.fAddFunctionOfTwo1DPoints(Acoords.y, Bcoords.y, SAM_FUNC_MEAN, false);
    var bcx = illustration.fAddFunctionOfTwo1DPoints(Bcoords.x, Ccoords.x, SAM_FUNC_MEAN, false);
    var bcy = illustration.fAddFunctionOfTwo1DPoints(Bcoords.y, Ccoords.y, SAM_FUNC_MEAN, false);
    var cax = illustration.fAddFunctionOfTwo1DPoints(Ccoords.x, Acoords.x, SAM_FUNC_MEAN, false);
    var cay = illustration.fAddFunctionOfTwo1DPoints(Ccoords.y, Acoords.y, SAM_FUNC_MEAN, false);
    var AB  = illustration.fAdd2DPoint(abx, aby);
    var BC  = illustration.fAdd2DPoint(bcx, bcy);
    var CA  = illustration.fAdd2DPoint(cax, cay);

    fCh02_addSierpinskiTri(illustration, A, AB, CA, recursion_depth, visibility_idx+1);
    fCh02_addSierpinskiTri(illustration, B, AB, BC, recursion_depth, visibility_idx+1);
    fCh02_addSierpinskiTri(illustration, C, CA, BC, recursion_depth, visibility_idx+1);

    var obj;
    obj = illustration.fAdd2DPolygon([A,AB,CA],0,BLACK_COLOR, LIGHT_GREEN_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, vispoly);
    obj = illustration.fAdd2DPolygon([B,AB,BC],0,BLACK_COLOR, LIGHT_GREEN_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, vispoly);
    obj = illustration.fAdd2DPolygon([C,CA,BC],0,BLACK_COLOR, LIGHT_GREEN_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, vispoly);

    obj = illustration.fAdd2DLine(AB, CA, BLACK_COLOR, 1, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(obj, visline);
    obj = illustration.fAdd2DLine(AB, BC, BLACK_COLOR, 1, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(obj, visline);
    obj = illustration.fAdd2DLine(BC, CA, BLACK_COLOR, 1, false, false, 6, 3);
    illustration.fSetVisibilityBooleans(obj, visline);

}

//================================================================================
// The SIERPINSKI canvas
//================================================================================
function fCh02_InitSierpinski(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("sierpinski_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.5, -0.3, 1.5, 2, false, -3.5, -3.0, +7.5, +3.0, 1.0);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mGridSize = 1.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var obj;
    var text_pos;
    var A = illustration.fLazyAdd2DPoint(-1.0, 0.0, true);
    var B = illustration.fLazyAdd2DPoint(0.0, Math.sqrt(3), true);
    var C = illustration.fLazyAdd2DPoint(+1.0, 0.0, true);
    var O = illustration.fLazyAdd2DPoint(0.0, 0.0, false);

    var Acoords = illustration.fGet1DIndicesFrom2DPoint(A);
    var Bcoords = illustration.fGet1DIndicesFrom2DPoint(B);
    var Ccoords = illustration.fGet1DIndicesFrom2DPoint(C);
    var abx = illustration.fAddFunctionOfTwo1DPoints(Acoords.x, Bcoords.x, SAM_FUNC_MEAN, false);
    var aby = illustration.fAddFunctionOfTwo1DPoints(Acoords.y, Bcoords.y, SAM_FUNC_MEAN, false);
    var bcx = illustration.fAddFunctionOfTwo1DPoints(Bcoords.x, Ccoords.x, SAM_FUNC_MEAN, false);
    var bcy = illustration.fAddFunctionOfTwo1DPoints(Bcoords.y, Ccoords.y, SAM_FUNC_MEAN, false);
    var cax = illustration.fAddFunctionOfTwo1DPoints(Ccoords.x, Acoords.x, SAM_FUNC_MEAN, false);
    var cay = illustration.fAddFunctionOfTwo1DPoints(Ccoords.y, Acoords.y, SAM_FUNC_MEAN, false);
    var AB  = illustration.fAdd2DPoint(abx, aby);
    var BC  = illustration.fAdd2DPoint(bcx, bcy);
    var CA  = illustration.fAdd2DPoint(cax, cay);

    illustration.fAdd2DPixelEquationAtVectorEndPoint(0, C, A, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, O, B, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(2, A, C, 1.0);
    fCh02_addSierpinskiTri(illustration, A, B, C, 5, 4);

    obj = illustration.fAdd2DPolygon([A,B,C],0,BLACK_COLOR, LIGHT_GREEN_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, [true, true, false]);
    illustration.fAdd2DCirclePixelRadius(A, 3, 0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(B, 3, 0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(C, 3, 0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fAdd2DLine(A,B, BLACK_COLOR, 1, false, false, 6,3);
    illustration.fAdd2DLine(B,C, BLACK_COLOR, 1, false, false, 6,3);
    illustration.fAdd2DLine(C,A, BLACK_COLOR, 1, false, false, 6,3);
    text_pos = illustration.fCreateTextOffsetPoints(A, B, 0.5, 2);
    obj = illustration.fAddPixelEquation(text_pos.mean2D_idx, text_pos.quad2D_idx, O, 3, "wrt_to_text_point", "wrt_to_text_point");
    illustration.fSetVisibilityBooleans(obj, [false, true, false]);
    obj = illustration.fAdd2DLine(A,B, RED_COLOR, 3, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, true, false]);

    text_pos = illustration.fCreateTextOffsetPoints(A, AB, 0.5, 2);
    obj = illustration.fAddPixelEquation(text_pos.mean2D_idx, text_pos.quad2D_idx, O, 4, "wrt_to_text_point", "wrt_to_text_point");
    illustration.fSetVisibilityBooleans(obj, [false, false, true, false]);
    obj = illustration.fAdd2DLine(A,AB, RED_COLOR, 3, true, false, 6,3);
    illustration.fSetVisibilityBooleans(obj, [false, false, true, false]);

    obj = illustration.fAdd2DCirclePixelRadius(AB, 4, 0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);
    obj = illustration.fAdd2DCirclePixelRadius(BC, 4, 0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
    obj = illustration.fAdd2DCirclePixelRadius(CA, 4, 0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
}

//================================================================================
// The SIERPINSKI canvas
//================================================================================
function fCh02_InitSierpinskiUsingMiddlePointFormula(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("sierpinski_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -1.75, -0.3, 1.75, 2, false, -3.5, -3.0, +7.5, +3.0, 0.8);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mGridSize = 1.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var obj;
    var A = illustration.fLazyAdd2DPoint(-1.0, 0.0, true);
    var B = illustration.fLazyAdd2DPoint(0.0, Math.sqrt(3), true);
    var C = illustration.fLazyAdd2DPoint(+1.0, 0.0, true);
    var O = illustration.fLazyAdd2DPoint(0.0, 0.0, false);

    var Acoords = illustration.fGet1DIndicesFrom2DPoint(A);
    var Bcoords = illustration.fGet1DIndicesFrom2DPoint(B);
    var Ccoords = illustration.fGet1DIndicesFrom2DPoint(C);
    var abx = illustration.fAddFunctionOfTwo1DPoints(Acoords.x, Bcoords.x, SAM_FUNC_MEAN, false);
    var aby = illustration.fAddFunctionOfTwo1DPoints(Acoords.y, Bcoords.y, SAM_FUNC_MEAN, false);
    var bcx = illustration.fAddFunctionOfTwo1DPoints(Bcoords.x, Ccoords.x, SAM_FUNC_MEAN, false);
    var bcy = illustration.fAddFunctionOfTwo1DPoints(Bcoords.y, Ccoords.y, SAM_FUNC_MEAN, false);
    var cax = illustration.fAddFunctionOfTwo1DPoints(Ccoords.x, Acoords.x, SAM_FUNC_MEAN, false);
    var cay = illustration.fAddFunctionOfTwo1DPoints(Ccoords.y, Acoords.y, SAM_FUNC_MEAN, false);
    var AB  = illustration.fAdd2DPoint(abx, aby);
    var BC  = illustration.fAdd2DPoint(bcx, bcy);
    var CA  = illustration.fAdd2DPoint(cax, cay);

    illustration.fAdd2DPixelEquationAtVectorEndPoint(0, BC, A, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, CA, B, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(2, AB, C, 1.0);
    fCh02_addSierpinskiTri(illustration, A, B, C, 5, 4);

    obj = illustration.fAdd2DPolygon([A,B,C],0,BLACK_COLOR, LIGHT_GREEN_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, [true, false]);
    illustration.fAdd2DCirclePixelRadius(A, 3, 0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(B, 3, 0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(C, 3, 0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fAdd2DLine(A,B, BLACK_COLOR, 1, false, false, 6,3);
    illustration.fAdd2DLine(B,C, BLACK_COLOR, 1, false, false, 6,3);
    illustration.fAdd2DLine(C,A, BLACK_COLOR, 1, false, false, 6,3);


    obj = illustration.fAdd2DEquationNoPopLine(3, B, A, 0.5, 1.0, [false, true, true, false]);
    obj = illustration.fAdd2DEquationNoPopLine(4, C, B, 0.5, 1.0, [false, false, true, false]);
    obj = illustration.fAdd2DEquationNoPopLine(5, C, A, 0.5, 1.0, [false, false, true, false]);

    obj = illustration.fAdd2DCirclePixelRadius(AB, 4, 0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, [false, true]);
    obj = illustration.fAdd2DCirclePixelRadius(BC, 4, 0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);
    obj = illustration.fAdd2DCirclePixelRadius(CA, 4, 0, BLACK_COLOR, GRAY_COLOR, true);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);
}

//================================================================================
// The TRANSLATE A VECTOR canvas
//================================================================================
function fCH2_InitVectorTranslateCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("vectrans_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -2.15, -1.625, +2.15, +1.625, false, -2.0, -1.5, 2.0, 1.5, 1.0);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.5;
    illustration.mSquareSize = 0.25;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    // vector from A to B, though
    var delta;
    var A = illustration.fLazyAdd2DPoint(0.00, 0.00, false);
    var B = illustration.fLazyAdd2DPoint(0.75, 0.25, false);

    delta  = illustration.fLazyAdd2DPoint(0.50, 0.75, true);   // translate AB by delta
    var A1 = illustration.fAdd2DVectors(A, delta, true);
    var B1 = illustration.fAdd2DVectors(B, delta, true);
    delta  = illustration.fLazyAdd2DPoint(-1.25, 0.5, true);
    var A2 = illustration.fAdd2DVectors(A, delta, true);
    var B2 = illustration.fAdd2DVectors(B, delta, true);
    delta  = illustration.fLazyAdd2DPoint(0.625, -0.5, true);
    var A3 = illustration.fAdd2DVectors(A, delta, true);
    var B3 = illustration.fAdd2DVectors(B, delta, true);
    delta  = illustration.fLazyAdd2DPoint(-1.5, -1.25, true);
    var A4 = illustration.fAdd2DVectors(A, delta, true);
    var B4 = illustration.fAdd2DVectors(B, delta, true);
    delta  = illustration.fLazyAdd2DPoint(0.0, 0.0, true);      // need to add 0,0 because of moveability
    var A5 = illustration.fAdd2DVectors(A, delta, true);
    var B5 = illustration.fAdd2DVectors(B, delta, true);
    delta  = illustration.fLazyAdd2DPoint(0.0, -1.25, true);
    var A6 = illustration.fAdd2DVectors(A, delta, true);
    var B6 = illustration.fAdd2DVectors(B, delta, true);
    delta  = illustration.fLazyAdd2DPoint(-1.75, 1.125, true);
    var A7 = illustration.fAdd2DVectors(A, delta, true);
    var B7 = illustration.fAdd2DVectors(B, delta, true);

    var idxobj_00 = illustration.fAdd2DLine(A1, B1, "rgba(250,120,120,1.0)", 2, true, true, 1.0, 0.0);
    var idxobj_01 = illustration.fAdd2DLine(A2, B2, "rgba(250,120,120,1.0)", 2, true, true, 1.0, 0.0);
    var idxobj_02 = illustration.fAdd2DLine(A3, B3, "rgba(250,120,120,1.0)", 2, true, true, 1.0, 0.0);
    var idxobj_03 = illustration.fAdd2DLine(A4, B4, "rgba(250,120,120,1.0)", 2, true, true, 1.0, 0.0);
    var idxobj_04 = illustration.fAdd2DLine(A5, B5, "rgba(250,120,120,1.0)", 2, true, true, 1.0, 0.0);
    var idxobj_05 = illustration.fAdd2DLine(A6, B6, "rgba(250,120,120,1.0)", 2, true, true, 1.0, 0.0);
    var idxobj_06 = illustration.fAdd2DLine(A7, B7, "rgba(250,120,120,1.0)", 2, true, true, 1.0, 0.0);

    var idxanim_00 = illustration.fAddAnimatedLine(idxobj_04, idxobj_01, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_00, [false, true, false, false]);
    var idxobj_10 = illustration.fAdd2DLine(A2, B2, "rgba(250,120,120,0.0)", 2, true, true, 1.0, 0.0);
    var idxanim_01 = illustration.fAddAnimatedLine(idxobj_10, idxobj_01, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_01, [false, true, false, false]);
    var idxobj_11 = illustration.fAdd2DLine(A5, B5, "rgba(250,120,120,0.0)", 2, true, true, 1.0, 0.0);
    var idxanim_02 = illustration.fAddAnimatedLine(idxobj_04, idxobj_11, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_02, [false, true, false, false]);
    var idxanim_03 = illustration.fAddAnimatedLine(idxobj_01, idxobj_02, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_03, [false, false, true, false]);
    var idxobj_12 = illustration.fAdd2DLine(A3, B3, "rgba(250,120,120,0.0)", 2, true, true, 1.0, 0.0);
    var idxanim_04 = illustration.fAddAnimatedLine(idxobj_12, idxobj_02, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_04, [false, false, true, false]);
    var idxanim_05 = illustration.fAddAnimatedLine(idxobj_01, idxobj_03, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_05, [false, false, false, true]);
    var idxanim_07 = illustration.fAddAnimatedLine(idxobj_01, idxobj_04, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_07, [false, false, false, true]);
    var idxanim_09 = illustration.fAddAnimatedLine(idxobj_01, idxobj_00, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_09, [false, false, false, true]);
    var idxanim_10 = illustration.fAddAnimatedLine(idxobj_01, idxobj_05, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_10, [false, false, false, true]);
    var idxanim_11 = illustration.fAddAnimatedLine(idxobj_01, idxobj_06, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_11, [false, false, false, true]);

    illustration.fSetVisibilityBooleans(idxobj_04, [true, false]);
    illustration.fSetVisibilityBooleans(idxobj_01, [false, false, true]);
    illustration.fSetVisibilityBooleans(idxobj_02, [false, false, false, true]);
    illustration.fSetVisibilityBooleans(idxobj_03, [false, false, false, false]);
    illustration.fSetVisibilityBooleans(idxobj_00, [false, false, false, false]);
    illustration.fSetVisibilityBooleans(idxobj_05, [false, false, false, false]);
    illustration.fSetVisibilityBooleans(idxobj_06, [false, false, false, false]);

    // equations
    var theFirstU_obj = illustration.fAdd2DEquationNoPopLine(0, B5, A5, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(theFirstU_obj, [true, false]);

    var theSecondU_obj = illustration.fAdd2DEquationNoPopLine(1, B2, A2, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(theSecondU_obj, [false, false, true]);
    var firstAnimatedU_obj = illustration.fAdd2DAnimatedEquationNoPop(theFirstU_obj, theSecondU_obj, 2, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(firstAnimatedU_obj, [false, true, false]);

    var theThirdU_obj = illustration.fAdd2DEquationNoPopLine(3, B3, A3, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(theThirdU_obj, [false, false, false, true]);
    var secondAnimatedU_obj = illustration.fAdd2DAnimatedEquationNoPop(theSecondU_obj, theThirdU_obj, 4, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(secondAnimatedU_obj, [false, false, true, false]);

    var theTopLeftU_obj = illustration.fAdd2DEquationNoPopLine(5, B7, A7, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(theTopLeftU_obj, [false]);
    var topLeftAnimatedU_obj = illustration.fAdd2DAnimatedEquationNoPop(theSecondU_obj, theTopLeftU_obj, 6, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(topLeftAnimatedU_obj, [false, false, false, true]);

    var theTopRightU_obj = illustration.fAdd2DEquationNoPopLine(7, B1, A1, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(theTopRightU_obj, [false, false, false, false]);
    topLeftAnimatedU_obj = illustration.fAdd2DAnimatedEquationNoPop(theSecondU_obj, theTopRightU_obj, 8, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(topLeftAnimatedU_obj, [false, false, false, true]);

    var theBotLeftU_obj = illustration.fAdd2DEquationNoPopLine(9, B4, A4, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(theBotLeftU_obj, [false]);
    var botLeftAnimatedU_obj = illustration.fAdd2DAnimatedEquationNoPop(theSecondU_obj, theBotLeftU_obj, 10, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(botLeftAnimatedU_obj, [false, false, false, true]);

    var theBotRightU_obj = illustration.fAdd2DEquationNoPopLine(11, B6, A6, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(theBotRightU_obj, [false]);
    var botRightAnimatedU_obj = illustration.fAdd2DAnimatedEquationNoPop(theSecondU_obj, theBotRightU_obj, 12, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(botRightAnimatedU_obj, [false, false, false, true]);

    theBotRightU_obj = illustration.fAdd2DEquationNoPopLine(13, B5, A5, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(theBotRightU_obj, [false, false, false, false]);
    botRightAnimatedU_obj = illustration.fAdd2DAnimatedEquationNoPop(theSecondU_obj, theBotRightU_obj, 14, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(botRightAnimatedU_obj, [false, false, false, true]);
}

// Not used
//================================================================================
// The CREATE A VECTOR FROM TWO POINTS canvas
//================================================================================
function fCH2_InitTwoPointsToVectorCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("twopoints_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -4.25, -1.25, +4.25, +1.75, false, -1.75, -0.75, 1.75, 0.75, 0.6);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 1.0;
    illustration.mSquareSize = 0.5;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var idx1D_00 = illustration.fAdd1DPoint(-1.0, true);
    var idx1D_01 = illustration.fAdd1DPoint(1.0, true);
    var idx1D_02 = illustration.fAdd1DPoint(+1.0, true);
    var idx1D_03 = illustration.fAdd1DPoint(-0.5, true);
    var idx1D_05 = illustration.fAdd1DPoint(0.05,false);
    var idx1D_06 = illustration.fAdd1DPoint(-1.0, false);
    var idx1D_07 = illustration.fAdd1DPoint(-0.05,false);
    var idx1D_12 = illustration.fAddFunctionOfTwo1DPoints(idx1D_00, idx1D_02, SAM_FUNC_MEAN, false);
    var idx1D_13 = illustration.fAddFunctionOfTwo1DPoints(idx1D_01, idx1D_03, SAM_FUNC_MEAN, false);
    var idx1D_14 = illustration.fAddFunctionOfTwo1DPoints(idx1D_02, idx1D_00, SAM_FUNC_SUB, false);
    var idx1D_15 = illustration.fAddFunctionOfTwo1DPoints(idx1D_03, idx1D_01, SAM_FUNC_SUB, false);
    var idx1D_16 = illustration.fAddFunctionOfTwo1DPoints(idx1D_06, idx1D_14, SAM_FUNC_MUL, false);
    var idx1D_17 = illustration.fAddFunctionOfTwo1DPoints(idx1D_06, idx1D_15, SAM_FUNC_MUL, false);

    var idx1D_18 = illustration.fAddFunctionOfTwo1DPoints(idx1D_14, idx1D_05, SAM_FUNC_SIGN_OF_A_TIMES_B, false);       // idx = 8
    var idx1D_19 = illustration.fAddFunctionOfTwo1DPoints(idx1D_02, idx1D_18, SAM_FUNC_ADD, false);                     // idx = 9
    var idx1D_20 = illustration.fAddFunctionOfTwo1DPoints(idx1D_15, idx1D_05, SAM_FUNC_SIGN_OF_A_TIMES_B, false);       // idx = 8
    var idx1D_21 = illustration.fAddFunctionOfTwo1DPoints(idx1D_03, idx1D_20, SAM_FUNC_ADD, false);                     // idx = 9

    var idx1D_22 = illustration.fAddFunctionOfTwo1DPoints(idx1D_14, idx1D_07, SAM_FUNC_SIGN_OF_A_TIMES_B, false);       // idx = 8
    var idx1D_23 = illustration.fAddFunctionOfTwo1DPoints(idx1D_00, idx1D_22, SAM_FUNC_ADD, false);                     // idx = 9
    var idx1D_24 = illustration.fAddFunctionOfTwo1DPoints(idx1D_15, idx1D_07, SAM_FUNC_SIGN_OF_A_TIMES_B, false);       // idx = 8
    var idx1D_25 = illustration.fAddFunctionOfTwo1DPoints(idx1D_01, idx1D_24, SAM_FUNC_ADD, false);                     // idx = 9

    var zerovectorX = illustration.fAdd1DPoint(0, false);
    var zerovectorY = illustration.fAdd1DPoint(0, false);
    var zerovector2D = illustration.fAdd2DPoint(zerovectorX, zerovectorY);
    
    var idx2D_00 = illustration.fAdd2DPoint(idx1D_00, idx1D_01);                						      	        // point idx = 0
    var idx2D_01 = illustration.fAdd2DPoint(idx1D_02, idx1D_03);                      						        // point idx = 1
    var idx2D_04 = illustration.fAdd2DPoint(idx1D_19, idx1D_21);                                                      // point idx = 4
    var idx2D_05 = illustration.fAdd2DPoint(idx1D_23, idx1D_25);
    var idx2D_06 = illustration.fAdd2DPoint(idx1D_12, idx1D_13);
    var idx2D_07 = illustration.fAdd2DPoint(idx1D_14, idx1D_15);
    var idx2D_08 = illustration.fAdd2DPoint(idx1D_16, idx1D_17);
    var idx2D_09 = illustration.fAdd2DPoint(idx1D_14, idx1D_17);

    var idxobj_00 = illustration.fAdd2DLine(idx2D_00, idx2D_01, "rgb(0,0,200)", 2, true, false, 1.0, 0.0);		        // 0: line/arrow point idx 0 to point idx 1
    illustration.fSetVisibilityBooleans(idxobj_00, [false, true, false]);

    var idxobj_04 = illustration.fAdd2DCirclePixelRadius(idx2D_00, 6.0, 0.0, BLACK_COLOR, "rgba(100,100,100,0.5)", true);
    illustration.fSetVisibilityBooleans(idxobj_04, [true]);
    var idxobj_01 = illustration.fAdd2DCirclePixelRadius(idx2D_01, 6.0, 0.0, BLACK_COLOR, "rgba(100,100,100,0.5)", true);                                        // 1:
    illustration.fSetVisibilityBooleans(idxobj_01, [true]);

    var idxobj_05 = illustration.fAddPixelEquation(idx2D_05, idx2D_08, zerovector2D, 0, "wrt_to_text_point", "wrt_to_text_point");    // 5:
    illustration.fSetVisibilityBooleans(idxobj_05, [true]);
    var idxobj_03 = illustration.fAddPixelEquation(idx2D_04, idx2D_07, zerovector2D, 1, "wrt_to_text_point", "wrt_to_text_point");    // 5:
    illustration.fSetVisibilityBooleans(idxobj_03, [true]);
    var idxobj_06 = illustration.fAddPixelEquation(idx2D_06, idx2D_09, zerovector2D, 2, "wrt_to_text_point", "wrt_to_text_point");    // 5:
    illustration.fSetVisibilityBooleans(idxobj_06, [false, true, false]);
    var idxobj_07 = illustration.fAdd2DLine(idx2D_01, idx2D_00, "rgb(0,0,200)", 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(idxobj_07, [false, false, true]);
    var idxobj_08 = illustration.fAddPixelEquation(idx2D_06, idx2D_09, zerovector2D, 3, "wrt_to_text_point", "wrt_to_text_point");    // 5:
    illustration.fSetVisibilityBooleans(idxobj_08, [false, false, true]);
}

//================================================================================
// The VECTOR ADDITION canvas
//================================================================================
function fCH2_InitVectorAdditionCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("vecadd_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -5.75, -3.25, 5.75, 3.25, true, -5.5, -3.0, +5.5, +3.0, 1.0);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mGridSize = 1.0;
    illustration.mSquareSize = 0.5;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var idx1D_00 = illustration.fAdd1DPoint(0, false);
    var idx1D_01 = illustration.fAdd1DPoint(0, false);
    var idx1D_02 = illustration.fAdd1DPoint(2.5, true);
    var idx1D_03 = illustration.fAdd1DPoint(0.5, true);
    var idx1D_04 = illustration.fAdd1DPoint(1.0, true);
    var idx1D_05 = illustration.fAdd1DPoint(1.75, true);

    var idx2D_00 = illustration.fAdd2DPoint(idx1D_00, idx1D_01);
    var idx2D_01 = illustration.fAdd2DPoint(idx1D_02, idx1D_03);
    var idx2D_02 = illustration.fAdd2DPoint(idx1D_04, idx1D_05);

    var idxobj_00 = illustration.fAdd2DLine(idx2D_00, idx2D_01, "rgb(200,0,0)", 2, true, false, 1.0, 0.0);
    var idxobj_01 = illustration.fAdd2DLine(idx2D_00, idx2D_02, "rgb(0,200,0)", 2, true, false, 1.0, 0.0);

    // add orthogonal coordinate lines with text for the RED vector
    var ortho_idxs_00 = illustration.fAddOrthogonalCoordinateLine(idx2D_01, "X-axis", 0.4, "rgb(170,170,170)", true, true, 2);
    illustration.fSetVisibilityBooleans(ortho_idxs_00.line_idx, [false, true, true, true, true, true, true, true, true, false]);
    illustration.fSetVisibilityBooleans(ortho_idxs_00.text_idx, [false, true, true, true, true, true, true, true, true, false]);
    var ortho_idxs_01 = illustration.fAddOrthogonalCoordinateLine(idx2D_01, "Y-axis", 0.4, "rgb(170,170,170)", true, true, 2);
    illustration.fSetVisibilityBooleans(ortho_idxs_01.line_idx, [false, false, true, true, true, true, true, true, true, false]);
    illustration.fSetVisibilityBooleans(ortho_idxs_01.text_idx, [false, false, true, true, true, true, true, true, true, false]);

    // add orthogonal coordinate lines with text for the GREEN vector
    var ortho_idxs_02 = illustration.fAddOrthogonalCoordinateLine(idx2D_02, "X-axis", 0.4, "rgb(170,170,170)", true, true, 2);
    illustration.fSetVisibilityBooleans(ortho_idxs_02.line_idx, [false, false, false, true, true, true, true, true, true, false]);
    illustration.fSetVisibilityBooleans(ortho_idxs_02.text_idx, [false, false, false, true, true, true, true, true, true, false]);
    var ortho_idxs_03 = illustration.fAddOrthogonalCoordinateLine(idx2D_02, "Y-axis", 0.4, "rgb(170,170,170)", true, true, 2);
    illustration.fSetVisibilityBooleans(ortho_idxs_03.line_idx, [false, false, false, true, true, true, true, true, true, false]);
    illustration.fSetVisibilityBooleans(ortho_idxs_03.text_idx, [false, false, false, true, true, true, true, true, true, false]);

    // create the sum of the two vectors
    var idx1D_08 = illustration.fAddFunctionOfTwo1DPoints(idx1D_02, idx1D_04, SAM_FUNC_ADD, false);  // adding X-coords of two vectors
    var idx1D_09 = illustration.fAddFunctionOfTwo1DPoints(idx1D_03, idx1D_05, SAM_FUNC_ADD, false);  // adding Y-coords of two vectors
    var idx2D_03 = illustration.fAdd2DPoint(idx1D_08, idx1D_09);                                     // create sum vector in 2D

    // add animated line for RED vector
    var idxobj_02 = illustration.fAdd2DLine(idx2D_02, idx2D_03, "rgb(250,120,120)", 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(idxobj_02, [false, false, false, false, true ]);
    var idxanim_00 = illustration.fAddAnimatedLine(idxobj_00, idxobj_02, 2000, 4, SAM_INTERPOLATION_SMOOTHSTEP, false);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_00, [false, false, false, false, true, false]);

    // add animated line for GREEN vector
    var idxobj_03 = illustration.fAdd2DLine(idx2D_01, idx2D_03, "rgb(120,250,120)", 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(idxobj_03, [false, false, false, false, false, true ]);
    var idxanim_01 = illustration.fAddAnimatedLine(idxobj_01, idxobj_03, 2000, 4, SAM_INTERPOLATION_SMOOTHSTEP, false);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_01, [false, false, false, false, false, true, false]);

    // add animated line for BLUE (sum of RED and GREEN) vector
    var idxobj_04 = illustration.fAdd2DLine(idx2D_00, idx2D_03, "rgb(0,0,200)", 3, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(idxobj_04, [false, false, false, false, false, false, false, true]);

    var idxobj_05 = illustration.fAdd2DLine(0, 0, "rgb(0,0,200)", 3, true, false, 1.0, 0.0);  // line from (0,0) to (0,0)

    var idxanim_02 = illustration.fAddAnimatedLine(idxobj_05, idxobj_04, 2000, 2, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_02, [false, false, false, false, false, false, true, false]);

    var idxobj_06 = illustration.fAddText(idx2D_03, idx2D_03, "rgb(100,100,100)", ["(",idx1D_08,",",idx1D_09,")"], 2,
        "wrt_to_text_point", "wrt_to_text_point");
    illustration.fSetVisibilityBooleans(idxobj_06, [false, false, false, false, false, false, false, true, true, false]);

    var ortho_idxs_04 = illustration.fAddOrthogonalCoordinateLineOperator(idx2D_03, "X-axis", 0.7, "rgb(150,150,150)", true, 2);
    illustration.fSetVisibilityBooleans(ortho_idxs_04.line_idx, [false, false, false, false, false, false, false, false, true, false]);
    illustration.fSetVisibilityBooleans(ortho_idxs_04.text_idx, [false, false, false, false, false, false, false, false, true, false]);

    var ortho_idxs_05 = illustration.fAddOrthogonalCoordinateLineOperator(idx2D_03, "Y-axis", 0.9, "rgb(150,150,150)", true, 2);
    illustration.fSetVisibilityBooleans(ortho_idxs_05.line_idx, [false, false, false, false, false, false, false, false, true, false]);
    illustration.fSetVisibilityBooleans(ortho_idxs_05.text_idx, [false, false, false, false, false, false, false, false, true, false]);


    var text_pos;
    text_pos = illustration.fCreateTextOffsetPoints(idx2D_01, idx2D_00, 0.50, 1);
    var idxobj_07 = illustration.fAddPixelEquation(text_pos.mean2D_idx, text_pos.quad2D_idx, idx2D_00, 0, "wrt_to_text_point", "wrt_to_text_point");
    illustration.fSetVisibilityBooleans(idxobj_07, [false, false, false, false, false, false, false, false, false, true]);

    text_pos = illustration.fCreateTextOffsetPoints(idx2D_02, idx2D_00, 0.50, 3);
    var idxobj_08 = illustration.fAddPixelEquation(text_pos.mean2D_idx, text_pos.quad2D_idx, idx2D_00, 1, "wrt_to_text_point", "wrt_to_text_point");
    illustration.fSetVisibilityBooleans(idxobj_08, [false, false, false, false, false, false, false, false, false, true]);

    text_pos = illustration.fCreateTextOffsetPoints(idx2D_03, idx2D_00, 0.45, 0);
    var idxobj_09 = illustration.fAddPixelEquation(text_pos.mean2D_idx, text_pos.quad2D_idx, idx2D_00, 2, "wrt_to_text_point", "wrt_to_text_point");
    illustration.fSetVisibilityBooleans(idxobj_09, [false, false, false, false, false, false, false, false, false, true])
}



//================================================================================
// The ADDITION of THREE VECTORS canvas
//================================================================================
function fCH2_InitAdditionOfThreeVectorsCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("threevecadd_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -3.75, -3.25, 7.75, 3.25, false, -3.5, -3.0, +7.5, +3.0, 1.0);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var idx1D_00 = illustration.fAdd1DPoint(0, false);
    var idx1D_01 = illustration.fAdd1DPoint(0, false);
    var idx1D_02 = illustration.fAdd1DPoint(1.0, true);
    var idx1D_03 = illustration.fAdd1DPoint(1.0, true);
    var idx1D_04 = illustration.fAdd1DPoint(-1.5, true);
    var idx1D_05 = illustration.fAdd1DPoint(2.0, true);
    var idx1D_06 = illustration.fAdd1DPoint(-1.0, true);
    var idx1D_07 = illustration.fAdd1DPoint(-2.0, true);
    var idx1D_08 = illustration.fAdd1DPoint(4.0, true);         // our second origin (x): right coord system
    var idx1D_09 = illustration.fAdd1DPoint(0.0, true);         // our second origin (y): left coord system

    // translate our three vector to second origin
    var idx1D_10 = illustration.fAddFunctionOfTwo1DPoints(idx1D_08, idx1D_02, SAM_FUNC_ADD, false);
    var idx1D_11 = illustration.fAddFunctionOfTwo1DPoints(idx1D_09, idx1D_03, SAM_FUNC_ADD, false);
    var idx1D_12 = illustration.fAddFunctionOfTwo1DPoints(idx1D_08, idx1D_04, SAM_FUNC_ADD, false);
    var idx1D_13 = illustration.fAddFunctionOfTwo1DPoints(idx1D_09, idx1D_05, SAM_FUNC_ADD, false);
    var idx1D_14 = illustration.fAddFunctionOfTwo1DPoints(idx1D_08, idx1D_06, SAM_FUNC_ADD, false);
    var idx1D_15 = illustration.fAddFunctionOfTwo1DPoints(idx1D_09, idx1D_07, SAM_FUNC_ADD, false);

    // create "parallel-förflyttade" vectors
    var idx1D_16 = illustration.fAddFunctionOfTwo1DPoints(idx1D_10, idx1D_04, SAM_FUNC_ADD, false);
    var idx1D_17 = illustration.fAddFunctionOfTwo1DPoints(idx1D_11, idx1D_05, SAM_FUNC_ADD, false);
    var idx1D_18 = illustration.fAddFunctionOfTwo1DPoints(idx1D_16, idx1D_06, SAM_FUNC_ADD, false);
    var idx1D_19 = illustration.fAddFunctionOfTwo1DPoints(idx1D_17, idx1D_07, SAM_FUNC_ADD, false);

    var O = illustration.fAdd2DPoint(idx1D_00, idx1D_01);    // vectors in left coord system
    var U = illustration.fAdd2DPoint(idx1D_02, idx1D_03);
    var V = illustration.fAdd2DPoint(idx1D_04, idx1D_05);
    var W = illustration.fAdd2DPoint(idx1D_06, idx1D_07);
    var idx2D_04 = illustration.fAdd2DPoint(idx1D_08, idx1D_09);    // vectors in right coord system
    var idx2D_05 = illustration.fAdd2DPoint(idx1D_10, idx1D_11);
    var idx2D_06 = illustration.fAdd2DPoint(idx1D_12, idx1D_13);
    var idx2D_07 = illustration.fAdd2DPoint(idx1D_14, idx1D_15);
    var idx2D_08 = illustration.fAdd2DPoint(idx1D_16, idx1D_17);    // parallel-translated vectors
    var idx2D_09 = illustration.fAdd2DPoint(idx1D_18, idx1D_19);

    // add three lines in the first origin (left coordinate system)
    illustration.fAdd2DLine(O, U, "rgb(200,0,0)", 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(O, V, "rgb(0,200,0)", 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(O, W, "rgb(0,0,200)", 2, true, false, 1.0, 0.0);

    // add three lines in the second origin (right coordinate system)
    var idxobj_03 = illustration.fAdd2DLine(idx2D_04, idx2D_05, "rgb(200,0,0)", 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(idxobj_03, [false, true]);
    var idxobj_04 = illustration.fAdd2DLine(idx2D_04, idx2D_06, "rgb(120,250,120)", 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(idxobj_04, [false, false, true, false]);
    var idxobj_05 = illustration.fAdd2DLine(idx2D_04, idx2D_07, "rgb(120,120,250)", 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(idxobj_05, [false, false, false, true, false]);

    // add parallel-translated vectors
    var idxobj_06 = illustration.fAdd2DLine(idx2D_05, idx2D_08, "rgb(0,200,0)", 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(idxobj_06, [false, false, true]);
    var idxobj_08 = illustration.fAdd2DLine(idx2D_08, idx2D_09, "rgb(0,0,200)", 2, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(idxobj_08, [false, false, false, true]);

    // add final sum vector
    var idxobj_09 = illustration.fAdd2DLine(idx2D_04, idx2D_09, "rgb(0,0,0)", 3, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(idxobj_09, [false, false, false, false, true]);

    var idxanim_00 = illustration.fAddAnimatedLine(idxobj_04, idxobj_06, 2000, 4, SAM_INTERPOLATION_SMOOTHSTEP, false);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_00, [false, false, true, false]);
    var idxanim_01 = illustration.fAddAnimatedLine(idxobj_05, idxobj_08, 2000, 4, SAM_INTERPOLATION_SMOOTHSTEP, false);
    illustration.fSetAnimatedObjectVisibilityBooleans(idxanim_01, [false, false, false, true, false]);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(0, O, U, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, O, V, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(2, O, W, 1.0);
}

//================================================================================
// The VECTOR SCALE canvas
//================================================================================
function fCH2_InitVectorScaleCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("vector_scale_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -3.0, -2.5, 7.0, 2.5, false, -3.5, -3.0, +7.5, +3.0, 0.8);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mGridSize = 1.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var vx = illustration.fAdd1DPoint(1.0, true);
    var vy = illustration.fAdd1DPoint(1.0, true);
    var ox2 = illustration.fAdd1DPoint(4.0, false);                // our second origin (x): right coord system
    var oy2 = illustration.fAdd1DPoint(0.0, false);                // our second origin (y): left coord system
    var k = illustration.fAdd1DPoint(1.5, false);                  // this is the scale factor!

    canvas.mSamObj.mSliderConnectedTo1DPointIdx[0]  = k;               // this is how we connect the "slider" to a 1D-value...

    var kvx   = illustration.fAddFunctionOfTwo1DPoints(vx, k, SAM_FUNC_MUL, false);         // k*x
    var kvy   = illustration.fAddFunctionOfTwo1DPoints(vy, k, SAM_FUNC_MUL, false);         // k*y
    var kvx_o = illustration.fAddFunctionOfTwo1DPoints(kvx, ox2, SAM_FUNC_ADD, false);      // k*x translated to right coord system
    var kvy_o = illustration.fAddFunctionOfTwo1DPoints(kvy, oy2, SAM_FUNC_ADD, false);      // k*y translated to right coord system

    var O = illustration.fLazyAdd2DPoint(0,0,false);    // vectors in left coord system
    var V = illustration.fAdd2DPoint(vx, vy);

    var O2 = illustration.fAdd2DPoint(ox2, oy2);        // origin in right coord system
    var kV = illustration.fAdd2DPoint(kvx_o, kvy_o);    // the scaled vector in right cooord system

    illustration.fAdd2DLine(O, V, "rgb(200,0,0)", 2, true, false, 1.0, 0.0);
    illustration.fAdd2DLine(O2, kV, "rgb(0,0,0)", 2, true, false, 1.0, 0.0);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(1, O, V, 1.0);
    illustration.fAdd2DPixelEquationAtVectorEndPoint(2, O2, kV, 1.0);

    var d_offset = illustration.fLazyAdd2DPoint(-2,-2);
    var kpos = illustration.fLazyAdd2DPoint(2,-2.2, false);
    illustration.fAddPixelEquation(kpos, kpos, d_offset, 0, "right", "bottom");
    illustration.fAddText(kpos, kpos, BLACK_COLOR, [k],2, "left", "bottom");


    illustration.fAdd2DCirclePixelRadius(O, 3, 0, BLACK_COLOR, RED_COLOR, true);
    illustration.fAdd2DCirclePixelRadius(O2, 3, 0, BLACK_COLOR, BLACK_COLOR, true);
}

//================================================================================
// The COMMUTATIVITY ADDITION canvas
//================================================================================
function fCH2_InitCommutativityAdditionCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("commutativity_addition_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

//    illustration = new SamIllustration3DObj(canvas, -4.25, -1.25, +4.25, +1.75, false, -1.75, -0.75, 1.75, 0.75, 0.6);   // coord space etc.
    illustration = new SamIllustration3DObj(canvas, -2.25, -0.5, +6.25, +2.5, false, -1.75, -0.75, 1.75, 0.75, 0.8);   // coord space etc.
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var zero_offset = illustration.fLazyAdd2DPoint(0,0,false);
    var O1     = illustration.fLazyAdd2DPoint(0,0,false);
    var U1     = illustration.fLazyAdd2DPoint(2.0, 1.5, true);
    var V1     = illustration.fLazyAdd2DPoint(-1.75, 0.5, true);
    var delta = illustration.fLazyAdd2DPoint(4.0, 0.0, false);
    var UV1   = illustration.fAdd2DVectors(U1, V1, false);

    var O2   = illustration.fAdd2DVectors(O1, delta, false);
    var U2   = illustration.fAdd2DVectors(U1, delta, true);
    var V2   = illustration.fAdd2DVectors(V1, delta, true);
    var VU2  = illustration.fAdd2DVectors(V2, U1, false);

    illustration.fAdd2DLine(O1, U1, RED_COLOR, 2, true, false, 6, 3);
    var Vline1 = illustration.fAdd2DLine(O1, V1, GREEN_COLOR, 2, true, false, 6, 3);
    var Uline2 = illustration.fAdd2DLine(O2, U2, RED_COLOR, 2, true, false, 6, 3);
    illustration.fAdd2DLine(O2, V2, GREEN_COLOR, 2, true, false, 6, 3);
    var UVline1 = illustration.fAdd2DLine(U1, UV1, GREEN_COLOR, 2, true, false, 6, 3);
    var VUline2 = illustration.fAdd2DLine(V2, VU2, RED_COLOR, 2, true, false, 6, 3);
    var sumline1 = illustration.fAdd2DLine(O1, UV1, BLUE_COLOR, 3, true, false, 6, 3);
    var sumline2 = illustration.fAdd2DLine(O2, VU2, BLUE_COLOR, 3, true, false, 6, 3);
    var zeroline1 = illustration.fAdd2DLine(O1, O1, BLUE_COLOR, 3, true, false, 6, 3);
    var zeroline2 = illustration.fAdd2DLine(O2, O2, BLUE_COLOR, 3, true, false, 6, 3);

    var vdash1 = illustration.fAdd2DLine(O1, V1, LIGHT_GREEN_COLOR, 1, true, true, 6, 3);
    var udash1 = illustration.fAdd2DLine(V1, UV1, LIGHT_RED_COLOR, 1, true, true, 6, 3);
    var vdash2 = illustration.fAdd2DLine(O2, U2, LIGHT_RED_COLOR, 1, true, true, 6, 3);
    var udash2 = illustration.fAdd2DLine(U2, VU2, LIGHT_GREEN_COLOR, 1, true, true, 6, 3);

    illustration.fSetVisibilityBooleans(Vline1, [true, false]);
    illustration.fSetVisibilityBooleans(Uline2, [true, false]);
    illustration.fSetVisibilityBooleans(UVline1, [false, false, true]);
    illustration.fSetVisibilityBooleans(VUline2, [false, false, true]);
    illustration.fSetVisibilityBooleans(sumline1, [false, false, false, true]);
    illustration.fSetVisibilityBooleans(sumline2, [false, false, false, true]);
    illustration.fSetVisibilityBooleans(vdash1, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(udash1, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(vdash2, [false, false, false, false, true]);
    illustration.fSetVisibilityBooleans(udash2, [false, false, false, false, true]);

    // add latex equations
    var ca, obj;
    illustration.fAdd2DEquationNoPopLine(0, O1, U1, 0.5, 1.0);

    illustration.fAdd2DEquationNoPopLine(4, O2, V2, 0.5, 1.0);

    ca = illustration.fAddComplexAnimated2DEquation(5,6,7, O1,V1, U1, UV1, 0.5, 0, 2000, 1, zero_offset, 1);
    illustration.fSetVisibilityBooleans(ca.start_id, [true, false]);
    ca = illustration.fAddComplexAnimated2DEquation(1,2,3, O2,U2, V2, VU2, 0.5, 0, 2000, 1, zero_offset, 1);
    illustration.fSetVisibilityBooleans(ca.start_id, [true, false]);

    obj = illustration.fAdd2DEquationNoPopLine(8, O1, UV1, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
    obj = illustration.fAdd2DEquationNoPopLine(9, O2, VU2, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);

    // animated lines
    obj = illustration.fAddAnimatedLine(Vline1, UVline1, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(obj, [false, true, false]);
    obj = illustration.fAddAnimatedLine(Uline2, VUline2, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(obj, [false, true, false]);
    obj = illustration.fAddAnimatedLine(zeroline1, sumline1, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(obj, [false, false, true, false]);
    obj = illustration.fAddAnimatedLine(zeroline2, sumline2, 2000, 1, SAM_INTERPOLATION_SMOOTHSTEP, true);
    illustration.fSetAnimatedObjectVisibilityBooleans(obj, [false, false, true, false]);
}


//================================================================================
// The ASSOCIATIVITY OF ADDITION canvas
//================================================================================
function fCH2_InitAssociativityAdditionCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("associativity_addition_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -4.25, -1.25, +4.25, +1.75, false, -1.75, -0.75, 1.75, 0.75, 0.8);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var O = illustration.fLazyAdd2DPoint(0.0, -0.5, false);
    var U = illustration.fLazyAdd2DPoint(-1.0, +0.5, true);
    var V = illustration.fLazyAdd2DPoint(1.0, +1.5, true);
    var W = illustration.fLazyAdd2DPoint(2.25, +0.5, true);

    var Ul  = illustration.fAdd2DLine(O, U, RED_COLOR, 2, true, false, 6, 3);
    var Vl  = illustration.fAdd2DLine(U, V, GREEN_COLOR, 2, true, false, 6, 3);
    var Wl  = illustration.fAdd2DLine(V, W, BLUE_COLOR, 2, true, false, 6, 3);
    var UWl = illustration.fAdd2DLine(U, W, "rgb(0,200,200)", 2, true, false, 6, 3);
    var OVl = illustration.fAdd2DLine(O, V, "rgb(200,200,0)", 2, true, false, 6, 3);
    var Uls = illustration.fAdd2DLine(O, U, LIGHT_RED_COLOR, 1, true, true, 6, 3);
    var Vls = illustration.fAdd2DLine(U, V, LIGHT_GREEN_COLOR, 1, true, true, 6, 3);
    var Wls = illustration.fAdd2DLine(V, W, LIGHT_BLUE_COLOR, 1, true, true, 6, 3);
    var Sl  = illustration.fAdd2DLine(O, W, BLACK_COLOR, 2, true, false, 6, 3);

    illustration.fSetVisibilityBooleans(Ul, [true, true, false, true]);
    illustration.fSetVisibilityBooleans(Vl, [true, false, false, true]);
    illustration.fSetVisibilityBooleans(Wl, [true, false, true]);
    illustration.fSetVisibilityBooleans(Sl, [false, true]);
    illustration.fSetVisibilityBooleans(UWl, [false, true, false]);
    illustration.fSetVisibilityBooleans(OVl, [false, false, true, false]);
    illustration.fSetVisibilityBooleans(Uls, [false, false, true, false]);
    illustration.fSetVisibilityBooleans(Vls, [false, true, true, false]);
    illustration.fSetVisibilityBooleans(Wls, [false, true, false]);

    var obj;
    illustration.fAdd2DEquationNoPopLine(0, U, O, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(1, V, U, 0.5, 1.0);
     illustration.fAdd2DEquationNoPopLine(2, W, V, 0.5, 1.0);
    obj = illustration.fAdd2DEquationNoPopLine(3, U, W, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true, false]);
    obj = illustration.fAdd2DEquationNoPopLine(4, O, W, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true, false]);
    obj = illustration.fAdd2DEquationNoPopLine(5, O, V, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, true, false]);
    obj = illustration.fAdd2DEquationNoPopLine(6, O, W, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, true, false]);
    obj = illustration.fAdd2DEquationNoPopLine(7, O, W, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, false, true]);
}

//================================================================================
// NON-ORTHONGOAL COORDINATE SYSTEM
//================================================================================
function fCH2_InitNonOrthogonalCoordinateSystemCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("non_orthogonal_coordinate_system_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -2.25*2, -1.75*2, +2.25*2, +1.75*2, false, -2.0*2, -1.5*2, 2.0*2, 1.5*2, 1.0);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 1.0;
    illustration.mSquareSize = 0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    // The origin
    var origin_x = illustration.fAdd1DPoint(0, false);
    var origin_y= illustration.fAdd1DPoint(0, false);
    // Place where to put the text for the origin
    var origin_text_x = illustration.fAdd1DPoint(-0.05, false);
    var origin_text_y = illustration.fAdd1DPoint(-0.05, false);
    // The point P
    var pointP_x = illustration.fAdd1DPoint(2, true);
    var pointP_y = illustration.fAdd1DPoint(1.0, true); 
    // Helper variables
    var unity = illustration.fAdd1DPoint(1.0,false);
    // The first movable basis vector e1 = (e11, e12)
    var e11 = illustration.fAdd1DPoint(1.0,true);
    var e12 = illustration.fAdd1DPoint(0.0,true);
    // The second movable basis vector e2 = (e21, e22)
    var e21 = illustration.fAdd1DPoint(-1.0,true);
    var e22 = illustration.fAdd1DPoint(1.0,true);
    // The determinant e11 * e22 - e21 * e12
    var left_part = illustration.fAddFunctionOfTwo1DPoints(e11, e22, SAM_FUNC_MUL, false);
    var right_part = illustration.fAddFunctionOfTwo1DPoints(e21, e12, SAM_FUNC_MUL, false);
    var detE = illustration.fAddFunctionOfTwo1DPoints(left_part, right_part, SAM_FUNC_SUB, false);
    var one_over_detE = illustration.fAddFunctionOfTwo1DPoints(unity, detE, SAM_FUNC_DIV, false);
    // The x-coordinate = 1/detE * ( px*e22 - py*e21 )
    left_part = illustration.fAddFunctionOfTwo1DPoints(pointP_x, e22, SAM_FUNC_MUL, false);
    right_part = illustration.fAddFunctionOfTwo1DPoints(pointP_y, e21, SAM_FUNC_MUL, false);
    var line = illustration.fAddFunctionOfTwo1DPoints(left_part, right_part, SAM_FUNC_SUB, false);
    var x_coord = illustration.fAddFunctionOfTwo1DPoints(one_over_detE, line, SAM_FUNC_MUL, false);
    // The y-coordinate = 1/detE * ( -px*e12 + py*e11 )
    left_part = illustration.fAddFunctionOfTwo1DPoints(pointP_x, e12, SAM_FUNC_MUL, false);
    right_part = illustration.fAddFunctionOfTwo1DPoints(pointP_y, e11, SAM_FUNC_MUL, false);
    line = illustration.fAddFunctionOfTwo1DPoints(right_part, left_part, SAM_FUNC_SUB, false);
    var y_coord = illustration.fAddFunctionOfTwo1DPoints(one_over_detE, line, SAM_FUNC_MUL, false);

    var x_coord_times_e1_x = illustration.fAddFunctionOfTwo1DPoints(e11, x_coord , SAM_FUNC_MUL, false);
    var x_coord_times_e1_y = illustration.fAddFunctionOfTwo1DPoints(e12, x_coord , SAM_FUNC_MUL, false);

    // First example: non-movable basis vector, first vector e1_ex1 = (e11_ex1, e12_ex1)
    var e11_ex1 = illustration.fAdd1DPoint(1.0, false);
    var e12_ex1 = illustration.fAdd1DPoint(0.0, false);
    // First example: non-movable basis vector, second vector e1_ex1 = (e11_ex1, e12_ex1)
    var e21_ex1 = illustration.fAdd1DPoint(0.0, false);
    var e22_ex1 = illustration.fAdd1DPoint(1.0, false);

    // Second example: non-movable basis vector, first vector e1_ex2 = (e11_ex2, e12_ex2)
    var e11_ex2 = illustration.fAdd1DPoint(1.0, false);
    var e12_ex2 = illustration.fAdd1DPoint(0.0, false);
    // Second example: non-movable basis vector, second vector e1_ex2 = (e11_ex2, e12_ex2)
    var e21_ex2 = illustration.fAdd1DPoint(1.0, false);
    var e22_ex2 = illustration.fAdd1DPoint(1.0, false);

    // 2D points of above
    var origin_2D = illustration.fAdd2DPoint(origin_x, origin_y);
    var pointP_2D = illustration.fAdd2DPoint(pointP_x, pointP_y);
    // Make sure we can only interact with pointP in the last step of the illustration
    illustration.fSet2DInteractivityBooleans(pointP_2D, [false, false, true]);
    var e1_2D = illustration.fAdd2DPoint(e11, e12);
    // Make sure we can only interact with e1 in the last step of the illustration
    illustration.fSet2DInteractivityBooleans(e1_2D, [false, false, true]);
    var x_coord_times_e1_2D = illustration.fAdd2DPoint(x_coord_times_e1_x, x_coord_times_e1_y);
    var e2_2D = illustration.fAdd2DPoint(e21, e22);
    // Make sure we can only interact with e1 in the last step of the illustration
    illustration.fSet2DInteractivityBooleans(e2_2D, [false, false, true]);

    var e1_ex1_2D = illustration.fAdd2DPoint(e11_ex1, e12_ex1);
    var e2_ex1_2D = illustration.fAdd2DPoint(e21_ex1, e22_ex1);
    var e1_ex2_2D = illustration.fAdd2DPoint(e11_ex2, e12_ex2);
    var e2_ex2_2D = illustration.fAdd2DPoint(e21_ex2, e22_ex2);

    // Objects 
    var e1_ex1_obj = illustration.fAdd2DLine(origin_2D, e1_ex1_2D, "rgb(200,0,0)", 5, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(e1_ex1_obj, [true, false]);
    var e2_ex1_obj = illustration.fAdd2DLine(origin_2D, e2_ex1_2D, "rgb(0, 200, 0)", 5, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(e2_ex1_obj, [true, false]);

    var e1_ex2_obj = illustration.fAdd2DLine(origin_2D, e1_ex2_2D, "rgb(200,0,0)", 5, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(e1_ex2_obj, [false, true, false]);
    var e2_ex2_obj = illustration.fAdd2DLine(origin_2D, e2_ex2_2D, "rgb(0, 200, 0)", 5, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(e2_ex2_obj, [false, true, false]);

    var e1_movable_obj = illustration.fAdd2DLine(origin_2D, e1_2D, "rgb(200,0,0)", 5, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(e1_movable_obj, [false, false, true]);
    var e2_movable_obj = illustration.fAdd2DLine(origin_2D, e2_2D, "rgb(0, 200, 0)", 5, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(e2_movable_obj, [false, false, true]);

    var along_e1_ex1_x = illustration.fAdd1DPoint(2.0, false);
    var along_e1_ex1_y = illustration.fAdd1DPoint(0.0, false);
    var along_e1_ex1_2D = illustration.fAdd2DPoint(along_e1_ex1_x, along_e1_ex1_y);

    var along_e1_ex2_x = illustration.fAdd1DPoint(1.0, false);
    var along_e1_ex2_y = illustration.fAdd1DPoint(0.0, false);
    var along_e1_ex2_2D = illustration.fAdd2DPoint(along_e1_ex2_x, along_e1_ex2_y);

    var right_ex1_obj = illustration.fAdd2DLine(origin_2D, along_e1_ex1_2D, "rgb(200,0,0)", 1, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(right_ex1_obj, [true, false, false]);

    var up_ex1_obj = illustration.fAdd2DLine(along_e1_ex1_2D, pointP_2D, "rgb(0, 200,0)", 1, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(up_ex1_obj, [true, false, false]);

    var right_ex2_obj = illustration.fAdd2DLine(origin_2D, along_e1_ex2_2D, "rgb(200,0,0)", 1, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(right_ex2_obj, [false, true, false]);
    var up_ex2_obj = illustration.fAdd2DLine(along_e1_ex2_2D, pointP_2D, "rgb(0, 200,0)", 1, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(up_ex2_obj, [false, true, false]);

    var two_e1_obj = illustration.fAdd2DLine(origin_2D, x_coord_times_e1_2D, "rgb(200,0,0)", 1, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(two_e1_obj, [false, false, true]);
    var up_obj = illustration.fAdd2DLine(x_coord_times_e1_2D, pointP_2D, "rgb(0, 200,0)", 1, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(up_obj, [false, false, true]);

    var zero = illustration.fAdd2DPoint(CONST_ZERO, CONST_ZERO);

    illustration.fAdd2DCirclePixelRadius(pointP_2D, 6.0, 0.0, BLACK_COLOR, "rgba(100,100,100,0.5)", true);

    var textPointP_ex1_obj = illustration.fAddTextWithPixelOffset(pointP_2D, pointP_2D, "rgb(0, 0, 0)", ["(2.0, 1.0)"], 2, "left", "bottom", zero);
    illustration.fSetVisibilityBooleans(textPointP_ex1_obj, [true, false]);
    var textPointP_ex2_obj = illustration.fAddTextWithPixelOffset(pointP_2D, pointP_2D, "rgb(0, 0, 0)", ["(1.0, 1.0)"], 2, "left", "bottom", zero);
    illustration.fSetVisibilityBooleans(textPointP_ex2_obj, [false, true, false]);
    var textPointP_obj = illustration.fAddTextWithPixelOffset(pointP_2D, pointP_2D, "rgb(0, 0, 0)", ["(",x_coord,",",y_coord,")"], 2, "left", "bottom", zero);
    illustration.fSetVisibilityBooleans(textPointP_obj, [false, false, true]);
    var origin_text_2D = illustration.fAdd2DPoint(origin_text_x, origin_text_y);
    illustration.fAdd2DCirclePixelRadius(origin_2D, 6.0, 0.0, BLACK_COLOR, "rgba(100,100,100,0.5)", true);

    // LaTeX symbols
    illustration.fLazyAdd2DPoint(5.0, 4.0, false);
    var zero_offset = illustration.fLazyAdd2DPoint(-5.0, 0.0, false);
    illustration.fAddPixelEquation(origin_text_2D, origin_text_2D, zero_offset, 0, "wrt_to_text_point", "wrt_to_text_point");
    illustration.fAddPixelEquation(pointP_2D, pointP_2D, zero_offset, 1, "right", "bottom");

    var obj;
    illustration.fAdd2DEquationNoPopLine(2, origin_2D, e1_2D, 0.5, 1.0);
    obj = illustration.fAdd2DEquationNoPopLine(3, e2_2D, origin_2D, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, false, true]);
    obj = illustration.fAdd2DEquationNoPopLine(4, e2_ex1_2D, origin_2D, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [true, false]);
    obj = illustration.fAdd2DEquationNoPopLine(5, e2_ex2_2D, origin_2D, 0.5, 1.0);
    illustration.fSetVisibilityBooleans(obj, [false, true, false]);
}

//================================================================================
// The UNIQUENESS OF COORDINATES canvas
//================================================================================
function fCH2_InitUniquenessOfCoordinatesCanvas(figure_number_string, video_link_string)
{
    var canvas;
    var illustration;
    canvas = document.getElementById("uniqueness_of_coordinates_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;

    illustration = new SamIllustration3DObj(canvas, -2.125*2+1.0, -1.75*2, +2.125*2+1.0, +1.75*2, false, -2.0*2+1.0, -1.5*2, 2.0*2+1.0, 1.5*2, 1.0);   // coord space etc.

    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.0;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    // The origin
    var origin_x = illustration.fAdd1DPoint(0, false);
    var origin_y= illustration.fAdd1DPoint(0, false);
    // Place where to put the text for the origin
    var origin_text_x = illustration.fAdd1DPoint(-0.05, false);
    var origin_text_y = illustration.fAdd1DPoint(-0.05, false);
    // The point P
    var pointP_x = illustration.fAdd1DPoint(3.0, true);
    var pointP_y = illustration.fAdd1DPoint(1.0, true); 
    // Helper variables
    var unity = illustration.fAdd1DPoint(1.0,false);
    // The first movable basis vector e1 = (e11, e12)
    var e11 = illustration.fAdd1DPoint(1.0,true);
    var e12 = illustration.fAdd1DPoint(0.0,true);
    // The second movable basis vector e2 = (e21, e22)
    var e21 = illustration.fAdd1DPoint(0.5,true);
    var e22 = illustration.fAdd1DPoint(1.0,true);
    // The determinant e11 * e22 - e21 * e12
    var left_part = illustration.fAddFunctionOfTwo1DPoints(e11, e22, SAM_FUNC_MUL, false);
    var right_part = illustration.fAddFunctionOfTwo1DPoints(e21, e12, SAM_FUNC_MUL, false);
    var detE = illustration.fAddFunctionOfTwo1DPoints(left_part, right_part, SAM_FUNC_SUB, false);
    var one_over_detE = illustration.fAddFunctionOfTwo1DPoints(unity, detE, SAM_FUNC_DIV, false);
    // The x-coordinate = 1/detE * ( px*e22 - py*e21 )
    left_part = illustration.fAddFunctionOfTwo1DPoints(pointP_x, e22, SAM_FUNC_MUL, false);
    right_part = illustration.fAddFunctionOfTwo1DPoints(pointP_y, e21, SAM_FUNC_MUL, false);
    var line = illustration.fAddFunctionOfTwo1DPoints(left_part, right_part, SAM_FUNC_SUB, false);
    var x_coord = illustration.fAddFunctionOfTwo1DPoints(one_over_detE, line, SAM_FUNC_MUL, false);
    // Create 75% of x-coordinate
    var seventyfive = illustration.fAdd1DPoint(0.75, false);
    var x_coord_seventyfive = illustration.fAddFunctionOfTwo1DPoints(x_coord, seventyfive, SAM_FUNC_MUL, false);

    // The y-coordinate = 1/detE * ( -px*e12 + py*e11 )
    left_part = illustration.fAddFunctionOfTwo1DPoints(pointP_x, e12, SAM_FUNC_MUL, false);
    right_part = illustration.fAddFunctionOfTwo1DPoints(pointP_y, e11, SAM_FUNC_MUL, false);
    line = illustration.fAddFunctionOfTwo1DPoints(right_part, left_part, SAM_FUNC_SUB, false);
    var y_coord = illustration.fAddFunctionOfTwo1DPoints(one_over_detE, line, SAM_FUNC_MUL, false);

    // Helper for red arrow going from the origin along x-axis
    var x_coord_times_e1_x = illustration.fAddFunctionOfTwo1DPoints(e11, x_coord , SAM_FUNC_MUL, false);
    var x_coord_times_e1_y = illustration.fAddFunctionOfTwo1DPoints(e12, x_coord , SAM_FUNC_MUL, false);
    // 75% variants
    var x_coord_75_times_e1_x = illustration.fAddFunctionOfTwo1DPoints(e11, x_coord_seventyfive , SAM_FUNC_MUL, false);
    var x_coord_75_times_e1_y = illustration.fAddFunctionOfTwo1DPoints(e12, x_coord_seventyfive , SAM_FUNC_MUL, false);

    // Helper for green arrow going from where purple arrow ends and in the direction of e2
    var y_coord_times_e2_x = illustration.fAddFunctionOfTwo1DPoints(e21, y_coord , SAM_FUNC_MUL, false);
    var y_coord_times_e2_y = illustration.fAddFunctionOfTwo1DPoints(e22, y_coord , SAM_FUNC_MUL, false);
    // 50% variant
    var fifty = illustration.fAdd1DPoint(0.5, false);
    var y_coord_50_times_e2_x = illustration.fAddFunctionOfTwo1DPoints(y_coord_times_e2_x, fifty , SAM_FUNC_MUL, false);
    var y_coord_50_times_e2_y = illustration.fAddFunctionOfTwo1DPoints(y_coord_times_e2_y, fifty , SAM_FUNC_MUL, false);

    //// First dashed line --- goes from minus 5 to 5
    // e2 times five
    var five = illustration.fAdd1DPoint(5.0,true);
    var e2_X5_x = illustration.fAddFunctionOfTwo1DPoints(e21, five, SAM_FUNC_MUL, false);
    var e2_X5_y = illustration.fAddFunctionOfTwo1DPoints(e22, five, SAM_FUNC_MUL, false);
    // e2 times minus five
    var minus_one = illustration.fAdd1DPoint(-1.0,true);
    var e2_mX5_x = illustration.fAddFunctionOfTwo1DPoints(e2_X5_x, minus_one, SAM_FUNC_MUL, false);
    var e2_mX5_y = illustration.fAddFunctionOfTwo1DPoints(e2_X5_y, minus_one, SAM_FUNC_MUL, false);
    // startpoint of first dashed line
    var dashed_startpoint_x = illustration.fAddFunctionOfTwo1DPoints(x_coord_75_times_e1_x, e2_X5_x, SAM_FUNC_ADD, false);
    var dashed_startpoint_y = illustration.fAddFunctionOfTwo1DPoints(x_coord_75_times_e1_y, e2_X5_y, SAM_FUNC_ADD, false);
    // endpoint of first dashed line
    var dashed_endpoint_x = illustration.fAddFunctionOfTwo1DPoints(x_coord_75_times_e1_x, e2_mX5_x, SAM_FUNC_ADD, false);
    var dashed_endpoint_y = illustration.fAddFunctionOfTwo1DPoints(x_coord_75_times_e1_y, e2_mX5_y, SAM_FUNC_ADD, false);

    // endpoint of green arrow
    var green_arrow_end_x = illustration.fAddFunctionOfTwo1DPoints(x_coord_75_times_e1_x, y_coord_times_e2_x , SAM_FUNC_ADD, false);
    var green_arrow_end_y = illustration.fAddFunctionOfTwo1DPoints(x_coord_75_times_e1_y, y_coord_times_e2_y , SAM_FUNC_ADD, false);

    // endpoint of yellow arrow
    var yellow_arrow_end_x = illustration.fAddFunctionOfTwo1DPoints(x_coord_times_e1_x, y_coord_50_times_e2_x , SAM_FUNC_ADD,false);
    var yellow_arrow_end_y = illustration.fAddFunctionOfTwo1DPoints(x_coord_times_e1_y, y_coord_50_times_e2_y , SAM_FUNC_ADD,false);

    //// Second dashed line --- goes from minus 5 to 5
    // e1 times five
//    var ten = illustration.fAdd1DPoint(10.0,true);
//    var e1_X10_x = illustration.fAddFunctionOfTwo1DPoints(e11, ten, SAM_FUNC_MUL, false);
//    var e1_X10_y = illustration.fAddFunctionOfTwo1DPoints(e12, ten, SAM_FUNC_MUL, false);
    // e1 times minus five
//    var e1_mX10_x = illustration.fAddFunctionOfTwo1DPoints(e1_X10_x, minus_one, SAM_FUNC_MUL, false);
//    var e1_mX10_y = illustration.fAddFunctionOfTwo1DPoints(e1_X10_y, minus_one, SAM_FUNC_MUL, false);
    // startpoint of second dashed line
//    var dashed2_startpoint_x = illustration.fAddFunctionOfTwo1DPoints(yellow_arrow_end_x, e1_X10_x, SAM_FUNC_ADD, false);
//    var dashed2_startpoint_y = illustration.fAddFunctionOfTwo1DPoints(yellow_arrow_end_y, e1_X10_y, SAM_FUNC_ADD, false);
    // endpoint of first dashed line
//    var dashed2_endpoint_x = illustration.fAddFunctionOfTwo1DPoints(yellow_arrow_end_x, e1_mX10_x, SAM_FUNC_ADD, false);
//    var dashed2_endpoint_y = illustration.fAddFunctionOfTwo1DPoints(yellow_arrow_end_y, e1_mX10_y, SAM_FUNC_ADD, false);

    // 2D points of above
    var origin_2D = illustration.fAdd2DPoint(origin_x, origin_y);
    var origin_text_2D = illustration.fAdd2DPoint(origin_text_x, origin_text_y);
    var pointP_2D = illustration.fAdd2DPoint(pointP_x, pointP_y);
    var e1_2D = illustration.fAdd2DPoint(e11, e12);
    var x_coord_times_e1_2D = illustration.fAdd2DPoint(x_coord_times_e1_x, x_coord_times_e1_y);
    var x_coord_75_times_e1_2D = illustration.fAdd2DPoint(x_coord_75_times_e1_x, x_coord_75_times_e1_y);
    var e2_2D = illustration.fAdd2DPoint(e21, e22);

    var green_arrow_end_2D = illustration.fAdd2DPoint(green_arrow_end_x, green_arrow_end_y);
    var yellow_arrow_end_2D = illustration.fAdd2DPoint(yellow_arrow_end_x, yellow_arrow_end_y);

    var dashed_startpoint_2D = illustration.fAdd2DPoint(dashed_startpoint_x, dashed_startpoint_y);
    var dashed_endpoint_2D = illustration.fAdd2DPoint(dashed_endpoint_x, dashed_endpoint_y);
//    var dashed2_startpoint_2D = illustration.fAdd2DPoint(dashed2_startpoint_x, dashed2_startpoint_y);
//    var dashed2_endpoint_2D = illustration.fAdd2DPoint(dashed2_endpoint_x, dashed2_endpoint_y);
    
    // Objects 
    var e1_movable_obj = illustration.fAdd2DLine(origin_2D, e1_2D, "rgb(200,0,0)", 5, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(e1_movable_obj, [true]);
    var e2_movable_obj = illustration.fAdd2DLine(origin_2D, e2_2D, "rgb(0, 200, 0)", 5, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(e2_movable_obj, [true]);

    var two_e1_obj = illustration.fAdd2DLine(origin_2D, x_coord_times_e1_2D, "rgb(200,0,0)", 1, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(two_e1_obj, [true, false, false, true]);
    var purple_arrow_obj = illustration.fAdd2DLine(origin_2D, x_coord_75_times_e1_2D, "rgb(200,0,200)", 1, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(purple_arrow_obj, [false, true, true, false]);
    var first_green_arrow_obj = illustration.fAdd2DLine(x_coord_times_e1_2D, pointP_2D, "rgb(0, 200,0)", 1, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(first_green_arrow_obj, [true, false, false, false]);
    var second_green_arrow_obj = illustration.fAdd2DLine(x_coord_75_times_e1_2D, green_arrow_end_2D, "rgb(0, 200,0)", 1, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(second_green_arrow_obj, [false, false, true, false]);        
    var dashed_line_obj = illustration.fAdd2DLine(dashed_startpoint_2D, dashed_endpoint_2D, "rgb(0, 0,0)", 1, true, true, 5.0, 5.0);
    illustration.fSetVisibilityBooleans(dashed_line_obj, [false, false, true, false]);
//    var dashed2_line_obj = illustration.fAdd2DLine(dashed2_startpoint_2D, dashed2_endpoint_2D, "rgb(0, 0,0)", 1, true, true, 5.0, 5.0);
//    illustration.fSetVisibilityBooleans(dashed2_line_obj, [false, false, false, true]);

    var yellow_arrow_obj = illustration.fAdd2DLine(x_coord_times_e1_2D, yellow_arrow_end_2D, "rgb(200, 200,0)", 1, true, false, 1.0, 0.0);
    illustration.fSetVisibilityBooleans(yellow_arrow_obj, [false, false, false, true]);

    illustration.fAdd2DCirclePixelRadius(pointP_2D, 6.0, 0.0, BLACK_COLOR, "rgba(100,100,100,0.5)", true);
    illustration.fAddText(pointP_2D, pointP_2D, "rgb(100,100,100)",
        ["P=(",x_coord,",",y_coord,")"], 2, "wrt_to_text_point", "wrt_to_text_point");

    illustration.fAdd2DCirclePixelRadius(origin_2D, 6.0, 0.0, BLACK_COLOR, "rgba(100,100,100,0.5)", true);
    illustration.fAddText(origin_text_2D, origin_text_2D, "rgb(100,100,100)",
        ["O"], 2, "wrt_to_text_point", "wrt_to_text_point");
}

