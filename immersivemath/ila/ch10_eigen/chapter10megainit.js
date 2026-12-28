var gScaleFactor = 1.0;        // to handle both retina and non-retina screens

function backingScale() {
    if ('devicePixelRatio' in window) {
        if (window.devicePixelRatio > 1) {
            return window.devicePixelRatio;
        }
    }
    return 1;
}

function fChapter10MegaInit()
{ 
    samMainSetup();
    gScaleFactor = backingScale();
    computeScaledSizes();
    fCH10_InitLinearCombinationOfImages('10.1', '');
    fCH10_InitSimpleVectorMappingEigenCanvas('10.3', '');
    fCH10_InitSimpleRotateMappingEigenCanvas('10.4', '');
    fCH10_InitSimpleVectorMappingEigenIICanvas('10.5', '');
    fCH10_InitSimpleVectorMappingEigen2Canvas('10.6', '');
    fCH10_InitCubeShadow3DCanvas('10.7', '');
    fCH10_InitGuitarCanvas('10.8', '');
    fCH10_InitThreeWeightsCanvas('10.9', '');
    fCH10_InitCovarianceEigenCanvas('10.10', '');

    window.onscroll = samOnScrollAllCanvases;
    gHasLoaded--;
    if(gHasLoaded <= 0) document.getElementById('loading_div').style.display = 'none';
    samResizeAllCanvases(false);
} 
