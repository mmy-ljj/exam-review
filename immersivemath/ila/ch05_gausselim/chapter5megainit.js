var gScaleFactor = 1.0;        // to handle both retina and non-retina screens

function backingScale() {
    if ('devicePixelRatio' in window) {
        if (window.devicePixelRatio > 1) {
            return window.devicePixelRatio;
        }
    }
    return 1;
}

function fChapter5MegaInit()
{ 
    samMainSetup();
    gScaleFactor = backingScale();
    computeScaledSizes();
    fCH5_InitComputerVisionTeaser('5.2', 'https://youtu.be/w4BD2_mBO1Q');
    fCH5_InitShowTwoLinesCanvas('5.3', '');
    fCH5_InitTwoLinesIntersectingCanvas('5.4', 'https://youtu.be/-IVUZvhVlEU');
    fCH5_InitCircleSolutionCanvas('5.7', 'https://youtu.be/mYVEGYnE9Wc');
    fCH5_InitTriangularSystemofEqCanvas('5.8', '');
    fCH5_InitFirstGaussianElimCanvas('5.9', 'https://youtu.be/1Bfv6SXmsmw');
    fCH5_InitNoSolutionCanvas('5.10', '');
    fCH5_InitInfSolutionsCanvas('5.11', '');
    fCH5_InitOneOrManySolutionsPlaneCanvas('5.12', 'https://youtu.be/i1BzmXb1XLE');
    fCH5_InitNoSolutionsPlaneCanvas('5.13', 'https://youtu.be/ZqhtxzNC3GY');
    fCH5_InitTwoParameterizationsOfPlane3DCanvas('5.14', '');

    window.onscroll = samOnScrollAllCanvases;
    gHasLoaded--;
    if(gHasLoaded <= 0) document.getElementById('loading_div').style.display = 'none';
    samResizeAllCanvases(false);
} 
