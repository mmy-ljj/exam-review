///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2014 Jacob Ström and Tomas Akenine-Möller
///////////////////////////////////////////////////////////////////////////////////////////////
// init functions for this chapter...

//=============================================================================
// The RIGHT ANGLE FORMULA canvas
//=============================================================================
function fCH1_InitRightAngleFormulaCanvas(figure_number_string, video_link_string)
{
    var radius = 0.25;
    const right_radius = 0.125;
    const radius_factor_for_text = 1.5;
    var canvas;
    var illustration;
    canvas = document.getElementById("right_angle_formula_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -1.5, -0.35, +1.5, +1.5, false, -1.5, -0.35, 1.5, 1.5, 1.0);
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.25;
    illustration.mSquareSize = 0.25;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var A_x = illustration.fAdd1DPoint(-1.0, false);
    var A_y = illustration.fAdd1DPoint(0.0, false);
    var B_x = illustration.fAdd1DPoint(+1.0, true);

    illustration.fAddLimitsTo1DPoint(B_x, -0.7, 1.4);

    var A = illustration.fAdd2DPoint(A_x, A_y);
    var B = illustration.fAdd2DPoint(B_x, A_y);


    var H = illustration.fLazyAdd2DPoint(+0.0, 1.25, false);
    var C = illustration.fAdd2DVectors(B, H, false);

    illustration.fAdd2DLine(A, B, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(A, C, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(B, C, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fCreateRightAngleLines(B, A, C, right_radius, ANGLE_COLOR, 1);
    illustration.fAddArc(A, B, C, radius, ANGLE_COLOR, 1, false);

    illustration.fAdd2DEquationNoPopRadius(0, A, B, C, radius, radius_factor_for_text);
    illustration.fAdd2DEquationNoPopLine(1, A, B, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(2, B, C, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(3, C, A, 0.5, 1.0);
}

//=============================================================================
// The LAW OF COSINES canvas
//=============================================================================
function fCH1_InitLawOfCosinesCanvas(figure_number_string, video_link_string)
{
    const radius = 0.25;
    const radius_factor_for_text = 1.5;
    var canvas;
    var illustration;
    canvas = document.getElementById("law_of_cosines_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -1.5, -0.5, +1.5, +1.5, false, -1.5, -0.35, 1.5, 1.5, 1.0);
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.25;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var A = illustration.fLazyAdd2DPoint(-1.25, +0.25, true);
    var B = illustration.fLazyAdd2DPoint(+1.25, -0.25, true);
    var C = illustration.fLazyAdd2DPoint(+0.25, 1.25, true);
    illustration.fAdd2DLine(A, B, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(B, C, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(C, A, BLACK_COLOR, 2, false, false, 1.0, 0.0);

    illustration.fAddArc(C, A, B, radius, ANGLE_COLOR, 1, false);
    illustration.fAdd2DEquationNoPopRadius(0, C, A, B, radius, radius_factor_for_text);
    illustration.fAdd2DEquationNoPopLine(1, B, C, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(2, C, A, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(3, A, B, 0.5, 1.0);
}

//=============================================================================
// The LAW OF SINES canvas
//=============================================================================
function fCH1_InitLawOfSinesCanvas(figure_number_string, video_link_string)
{
    const radius = 0.25;
    const radius_factor_for_text = 1.5;
    var canvas;
    var illustration;
    canvas = document.getElementById("law_of_sines_canvas");
    gSamFigures.push(canvas);
    canvas.mSamObj = new SamObj(canvas);
    canvas.mSamObj.mFigureNumber = figure_number_string;
    illustration = new SamIllustration3DObj(canvas, -1.5, -0.5, +1.5, +1.5, false, -1.5, -0.35, 1.5, 1.5, 1.0);
    canvas.mSamObj.mSamIllustration3DObj = illustration;
    illustration.mLabelPos = 0.25;
    illustration.mGridSize = 0.25;
    illustration.mSquareSize = 0.0;
    illustration.fSetupSimple2DEventListeners();
    illustration.fSetVideoLink(video_link_string);

    var A = illustration.fLazyAdd2DPoint(-1.25, +0.25, true);
    var B = illustration.fLazyAdd2DPoint(+1.25, -0.25, true);
    var C = illustration.fLazyAdd2DPoint(+0.25, 1.25, true);
    illustration.fAdd2DLine(A, B, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(B, C, BLACK_COLOR, 2, false, false, 1.0, 0.0);
    illustration.fAdd2DLine(C, A, BLACK_COLOR, 2, false, false, 1.0, 0.0);

    illustration.fAddArc(A, B, C, radius, ANGLE_COLOR, 1, false);
    illustration.fAddArc(B, A, C, radius, ANGLE_COLOR, 1, false);
    illustration.fAddArc(C, A, B, radius, ANGLE_COLOR, 1, false);

    illustration.fAdd2DEquationNoPopRadius(0, A, B, C, radius, radius_factor_for_text);
    illustration.fAdd2DEquationNoPopRadius(1, B, A, C, radius, radius_factor_for_text);
    illustration.fAdd2DEquationNoPopRadius(2, C, A, B, radius, radius_factor_for_text);
    illustration.fAdd2DEquationNoPopLine(3, B, C, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(4, C, A, 0.5, 1.0);
    illustration.fAdd2DEquationNoPopLine(5, A, B, 0.5, 1.0);
}
