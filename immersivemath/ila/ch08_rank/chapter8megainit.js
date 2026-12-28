var gScaleFactor = 1.0;        // to handle both retina and non-retina screens

function backingScale() {
    if ('devicePixelRatio' in window) {
        if (window.devicePixelRatio > 1) {
            return window.devicePixelRatio;
        }
    }
    return 1;
}

function fChapter8MegaInit()
{ 
    samMainSetup();
    gScaleFactor = backingScale();
    computeScaledSizes();
    fCH8_StructureFromSoundTeaser('8.2', 'https://www.youtube.com/watch?v=meegLqFKxvI');
    fCH8_InitSolutionsCanvas('8.3', '');
    fCH8_InitOrthoPlaneProjection3DCanvas('8.4', 'https://youtu.be/jAjfkq8Ij9g');

    window.onscroll = samOnScrollAllCanvases;
    gHasLoaded--;
    if(gHasLoaded <= 0) document.getElementById('loading_div').style.display = 'none';
    samResizeAllCanvases(false);
} 
