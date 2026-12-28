var gScaleFactor = 1.0;        // to handle both retina and non-retina screens

function backingScale() {
    if ('devicePixelRatio' in window) {
        if (window.devicePixelRatio > 1) {
            return window.devicePixelRatio;
        }
    }
    return 1;
}

function fChapter6MegaInit()
{ 
    samMainSetup();
    gScaleFactor = backingScale();
    computeScaledSizes();
    fCH6_InitImageTransform('6.1', 'https://youtu.be/Auu3mcmsoeI');
    fCH6_InitMatrixVisualization('6.2', '');
    fCH6_InitRotation2D('6.3', 'https://youtu.be/xsN8cD6oisY');
    fCH6_InitScaling2D('6.4', 'https://youtu.be/1O5lXgkxTlM');
    fCH6_InitShearing2D('6.5', 'https://youtu.be/cxbTV5Jjm6s');
    fCH6_InitMatricesNoCommute2D('6.6', '');
    fCH6_InitMatrixInverse2DVisualization('6.7', '');
    fCH6_InitFauxInverse2D('6.8', '');
    fCH6_InitOrthoTimesOrtho2DVisualization('6.9', '');
    fCH6_InitOrthoBaseChange2D('6.10', '');

    window.onscroll = samOnScrollAllCanvases;
    gHasLoaded--;
    if(gHasLoaded <= 0) document.getElementById('loading_div').style.display = 'none';
    samResizeAllCanvases(false);
} 
