var gScaleFactor = 1.0;        // to handle both retina and non-retina screens

function backingScale() {
    if ('devicePixelRatio' in window) {
        if (window.devicePixelRatio > 1) {
            return window.devicePixelRatio;
        }
    }
    return 1;
}

function fChapter4MegaInit()
{ 
    samMainSetup();
    gScaleFactor = backingScale();
    computeScaledSizes();
    fCH4_InitLambertsLawCanvas('4.1', '');
    fCH4_InitTorusCanvas('4.2', '');
    fCH4_InitOrientation2DCirclesCanvas('4.3', '');
    fCH4_InitOrientation2DVectorsCanvas('4.4', '');
    fCH4_InitOrientationIn3DCanvas('4.5', '');
    fCH4_InitRightHandCanvas('4.6', '');
    fCH3_InitParallelogramAreaCanvas('4.7', '');
    fCH4_InitInteractiveVectorProductCanvas('4.8', '');
    fCH4_InitVectorProductInsightCanvas('4.9', '');
    fCH4_InitCrossVectorProduct('4.10', '');
    fCH4_InitOrthonormalBasisCanvas('4.11', '');
    fCH4_InitParallelepipedCanvas('4.12', '');
    fCH4_InitSimpleVectorTripleProductCanvas('4.13', '');
    fCH4_InitTetrahedronCanvas('4.14', '');

    window.onscroll = samOnScrollAllCanvases;
    gHasLoaded--;
    if(gHasLoaded <= 0) document.getElementById('loading_div').style.display = 'none';
    samResizeAllCanvases(false);
} 
