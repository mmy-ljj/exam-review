var gScaleFactor = 1.0;        // to handle both retina and non-retina screens

function backingScale() {
    if ('devicePixelRatio' in window) {
        if (window.devicePixelRatio > 1) {
            return window.devicePixelRatio;
        }
    }
    return 1;
}

function fChapter2MegaInit()
{ 
    samMainSetup();
    gScaleFactor = backingScale();
    computeScaledSizes();
    fCH2_InitBreakoutGameCanvas('2.1', 'https://youtu.be/0_2BhtB2RnU');
    fCH2_InitLineSegmentEquivalentCanvas('2.2', 'https://youtu.be/tut0PEimYhk');
    fCH2_InitVectorTranslateCanvas('2.3', 'https://youtu.be/1aRLlNhb9KY');
    fCH2_InitParallelVectorsCanvas('2.4', 'https://youtu.be/atPQ4Zw9OTA');
    fCH2_InitVectorAddTriCanvas('2.5', 'https://youtu.be/8eTByrSp2Co');
    fCH2_InitVectorAddTri3DCanvas('2.6', 'https://youtu.be/LGrg719Qk9k');
    fCH2_InitVectorScaleCanvas('2.7', '');
    fCH2_InitVectorSubtraction2Canvas('2.8', 'https://youtu.be/R2rwoAL3gQI');
    fCh02_InitBox3D('2.9', '');
    fCH2_InitCommutativityAdditionCanvas('2.10', '');
    fCH2_InitAssociativityAdditionCanvas('2.11', 'https://youtu.be/-2p8hinxF6A');
    fCH2_InitVectorDistributivity3DCanvas('2.12', '');
    fCH2_InitAdditionOfThreeVectorsCanvas('2.13', '');
    fCH2_InitMiddlePointFormulaCanvas('2.14', '');
    fCh02_InitSierpinskiUsingMiddlePointFormula('2.15', '');
    fCH2_InitMassCenterPointFormulaCanvas('2.16', '');
    fCH2_InitMapBasisCanvas('2.17', '');
    fCH2_InitOneDimCoordCanvas('2.18', '');
    fCH2_InitTwoDimCoordCanvas('2.19', '');
    fCH2_InitThreeDimCoord3DCanvas('2.20', 'http://youtu.be/fVJkKZWDOZY');
    fCH2_InitVectorAdditionCanvas('2.21', 'http://youtu.be/zwVFh4CmH2c');
    fCH2_InitNonOrthogonalCoordinateSystemCanvas('2.22', '');
    fCH2_InitUniquenessOfCoordinatesCanvas('2.23', '');

    window.onscroll = samOnScrollAllCanvases;
    gHasLoaded--;
    if(gHasLoaded <= 0) document.getElementById('loading_div').style.display = 'none';
    samResizeAllCanvases(false);
} 
