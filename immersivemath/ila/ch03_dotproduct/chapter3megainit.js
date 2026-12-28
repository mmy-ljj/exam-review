var gScaleFactor = 1.0;        // to handle both retina and non-retina screens

function backingScale() {
    if ('devicePixelRatio' in window) {
        if (window.devicePixelRatio > 1) {
            return window.devicePixelRatio;
        }
    }
    return 1;
}

function fChapter3MegaInit()
{ 
    samMainSetup();
    gScaleFactor = backingScale();
    computeScaledSizes();
    fCH3_InitRayTracerCanvas('3.1', '');
    fCH3_InitAnglesCanvas('3.2', '');
    fCH3_InitRightAngleCanvas('3.3', '');
    fCH3_InitProjectionFormulaSimpleCanvas('3.4', '');
    fCH3_InitSumOfProjectionCanvas('3.5', '');
    fCH3_InitDotProductDerivationCanvas('3.6', '');
    fCH3_InitSimpleExampleCanvas('3.7', '');
    fCH3_InitInteractiveDotProductCanvas('3.8', 'https://youtu.be/ntPBHpjx0yA');
    fCH3_InitVectorLength2DCanvas('3.9', '');
    fCH3_InitLengthFormulaExplained('3.10', '');
    fCH3_InitTriangleInequalityCanvas('3.11', '');
    fCH3_InitParallelogramLawCanvas('3.12', '');
    fCH3_InitTriangleAreaCanvas('3.13', '');
    fCH3_InitStraightLineCanvas('3.14', '');
    fCH3_InitLine123DCanvas('3.15', 'http://youtu.be/LfhZ3unnAuY');
    fCH3_InitEdgeEquationCanvas('3.16', '');
    fCH3_InitPlane3DCanvas('3.18', '');
    fCH3_InitOrthogonalPlaneProjection3DCanvas('3.19', 'https://youtu.be/r5VCChxnLnQ');
    fCH3_InitShadows3DCanvas('3.20', '');
    fCH3_InitRayTracingExampleCanvas('3.21', '');
    fCH3_InitRayCircleIntersectionCanvas('3.22', '');
    fCH3_InitReflection3DCanvas('3.23', '');

    window.onscroll = samOnScrollAllCanvases;
    gHasLoaded--;
    if(gHasLoaded <= 0) document.getElementById('loading_div').style.display = 'none';
    samResizeAllCanvases(false);
} 
