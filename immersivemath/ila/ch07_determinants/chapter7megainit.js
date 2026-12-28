var gScaleFactor = 1.0;        // to handle both retina and non-retina screens

function backingScale() {
    if ('devicePixelRatio' in window) {
        if (window.devicePixelRatio > 1) {
            return window.devicePixelRatio;
        }
    }
    return 1;
}

function fChapter7MegaInit()
{ 
    samMainSetup();
    gScaleFactor = backingScale();
    computeScaledSizes();
    fCH7_InitFundamentalMatrix('7.1', '');
    fCH7_InitDeterminant2DVisualization('7.2', '');
    fCH7_InitDeterminant3DVisualization('7.3', '');
    fCH7_InitAddingRowDoesntChangeArea('7.4', '');
    fCH7_InitDetInverse2DVisualization('7.5', '');
    fCH7_InitDeterminant2DSolving('7.6', '');

    window.onscroll = samOnScrollAllCanvases;
    gHasLoaded--;
    if(gHasLoaded <= 0) document.getElementById('loading_div').style.display = 'none';
    samResizeAllCanvases(false);
} 
