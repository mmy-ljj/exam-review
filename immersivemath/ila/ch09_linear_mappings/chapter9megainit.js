var gScaleFactor = 1.0;        // to handle both retina and non-retina screens

function backingScale() {
    if ('devicePixelRatio' in window) {
        if (window.devicePixelRatio > 1) {
            return window.devicePixelRatio;
        }
    }
    return 1;
}

function fChapter9MegaInit()
{ 
    samMainSetup();
    gScaleFactor = backingScale();
    computeScaledSizes();
    fCH9_InitCompressionCanvas('9.2', 'https://youtu.be/0_2BhtB2RnU');
    fCH8_InitXsquaredCanvas('9.3', '');
    fCH8_InitXsquaredSidewaysCanvas('9.4', '');
    fCH8_InitSimpleVectorMappingCanvas('9.5', '');
    fCH8_InitComplexVectorMappingCanvas('9.6', '');
    fCH8_InitColumnsAreImagesOfBasisVectorsCanvas('9.7', '');
    fCH8_InitCubeShadow3DCanvas('9.8', '');

    window.onscroll = samOnScrollAllCanvases;
    gHasLoaded--;
    if(gHasLoaded <= 0) document.getElementById('loading_div').style.display = 'none';
    samResizeAllCanvases(false);
} 
