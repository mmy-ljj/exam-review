///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Ström and Tomas Akenine-Möller
///////////////////////////////////////////////////////////////////////////////////////////////
// misc helper functions and constants
///////////////////////////////////////////////////////////////////////////////////////////////

function samConvertRGBStringToIntegers(rgbstring)
{
    var rgba = rgbstring.substring(rgbstring.indexOf('(') + 1, rgbstring.lastIndexOf(')')).split(/,\s*/);
    var loop = Math.min(rgba.length, 4);     // safety check: we should not find more than 4 color components....

    if(loop == 3)
        return {hasAlpha:false, r:parseInt(rgba[0]), g:parseInt(rgba[1]), b:parseInt(rgba[2]), a:0};
    else
        return {hasAlpha:true, r:parseInt(rgba[0]), g:parseInt(rgba[1]), b:parseInt(rgba[2]), a:rgba[3]};
}

function samInterpolateRGBStrings(t, colstr0, colstr1)
{
    var one_minus_t = 1.0 - t;
    var col0 = samConvertRGBStringToIntegers(colstr0);
    var col1 = samConvertRGBStringToIntegers(colstr1);
    var hasAlpha = col0.hasAlpha && col1.hasAlpha;          // we only interpolate alpha if both colors have alpha

    var R = Math.round(one_minus_t * col0.r + t * col1.r);
    var G = Math.round(one_minus_t * col0.g + t * col1.g);
    var B = Math.round(one_minus_t * col0.b + t * col1.b);
    if(hasAlpha)
    {
        var A = one_minus_t * col0.a + t * col1.a;
        return "rgba(" + R + "," + G + "," + B + "," + A + ")";
    }
    else
    {
        return "rgb(" + R + "," + G + "," + B + ")";
    }
}


function samToggleClass(parent, div_id_section_text)
{
    var e = document.getElementById(div_id_section_text);
    if (e.className == "class_section_div_visible")
    {
        //console.log("Changing to hidden from class: " + e.className);
        e.className = "class_section_div_hidden";
        //console.log("visbility: " + e.visibility + "  left: " + e.left + "  position: " + e.position + "class: ");
        parent.style.background = "#eeeeee";       // would like to set background when section is collapsed
    }
    else
    {
        //console.log("Changing to visible from class: " + e.className);
        e.className = "class_section_div_visible";
        //console.log("visbility: " + e.visibility + "  left: " + e.left + "  position: " + e.position);
        parent.style.background = "#ffffff";       // and set it back when the section is expanded again -- could not get it to work though...
    }
    samResizeAllCanvases(true);
}


function samToggleDiv(parent, div_id_section_text)
{
    var e = document.getElementById(div_id_section_text);
    if (e.style.display == '')
    {
        e.style.display = 'none';
        parent.style.background = "#eeeeee";       // would like to set background when section is collapsed
    }
    else
    {
        e.style.display = '';
        parent.style.background = "#ffffff";       // and set it back when the section is expanded again -- could not get it to work though...
        samResizeAllCanvases(true);
    }
}

function samToggleDivIllustration(button, content_string)
{
    var div = document.getElementById (content_string);
    if(div.style.display == '')
    {
        div.style.display = 'none';
        button.value = '显示插图';
    }
    else
    {
        div.style.display = '';
        button.value = '隐藏插图';
    }
}

function samToggleDivObject(button, content_string, button_value_off, button_value_on)
{
    var div = document.getElementById (content_string);
    if(div.style.display == '')
    {
        div.style.display = 'none';
        button.value = button_value_off;
    }
    else
    {
        div.style.display = '';
        button.value = button_value_on;
    }
    samResizeAllCanvases(true);
}
function samToggleMainMenu(menu_id, menu_button_id)
{
    var e = document.getElementById(menu_id);
    var f = document.getElementById(menu_button_id);
    if (e.style.display == '')
    {
        e.style.display = 'none';
        f.style.display = '';
    }
    else
    {
        e.style.display = '';
        f.style.display = 'none';
    }
}

function samClamp(value, minval, maxval)
{
    return Math.max( minval, Math.min(value, maxval) );
}


function samRoundToNumDecimals(value, num_decimals)     // round the a special number of decimals
{
    var factor = Math.pow(10, num_decimals);
    var one_div_factor = num_decimals == 0 ? 1.0 : 1.0 / factor;
    return Math.round(value * factor) * one_div_factor;
}

// use these kind of inverted webstrings to get a bit of uniqueness
const PREFERENCES_PROOFS_ON                 = "com.immersivemath.preferences.proofs_on";
const PREFERENCES_SECTIONS_ON               = "com.immersivemath.preferences.sections_on";
const PREFERENCES_POPUPS_FOR_KEYWORDS_ON    = "com.immersivemath.preferences.popups_for_keywords_on";
const PREFERENCES_POPUPS_FOR_EQUATIONS_ON   = "com.immersivemath.preferences.popups_for_equations_on";
const PREFERENCES_POPUPS_FOR_THEODEFS_ON    = "com.immersivemath.preferences.popups_for_theorems_and_definitions_on";

// the following two arrays must match item 0 in consts and item 0 in IDs etc, and must have the same size
// the IDs must also match what we have in beginpreferences.html
var PREFERENCES_CONSTS = [PREFERENCES_PROOFS_ON, PREFERENCES_SECTIONS_ON, PREFERENCES_POPUPS_FOR_KEYWORDS_ON,
                          PREFERENCES_POPUPS_FOR_EQUATIONS_ON, PREFERENCES_POPUPS_FOR_THEODEFS_ON];
var PREFERENCES_IDs    = ["PROOFS_ON_checkbox", "SECTIONS_ON_checkbox", "POPUP_KEYWORDS_ON_checkbox",
                          "POPUP_EQUATIONS_ON_checkbox", "POPUP_THEODEFS_ON_checkbox"];
// now, show the popup -- used by samShowPopup() and samOnLongTouch()
function samDisplayPopup(the_calling_span, the_div_name)
{
    //console.log("SAM DISPLAY POPUP");
    var winWidth = samGetWindowWidth();
    var percent_width = 0.72;
    var the_div = document.getElementById(the_div_name);
    the_div.style.width = Math.round(winWidth * percent_width);
    the_div.style.left =  Math.round((winWidth - winWidth * percent_width - 20 - 20)*0.5) + "px";
    the_div.style.paddingTop = "10px";
    the_div.style.paddingLeft = "10px";
    the_div.style.paddingRight = "10px";
    the_div.style.paddingBottom = "10px";
    the_div.style.zIndex = 900;

    var rect = the_calling_span.getBoundingClientRect();
    the_div.style.display = "";

    var height = the_div.offsetHeight;
    the_div.style.display = "none";

    // position the text above or below the hover position?
    if(rect.bottom + height > samGetWindowHeight() - 20) the_div.style.top = the_calling_span.offsetTop - height - 2 + "px";
    else the_div.style.top = the_calling_span.offsetTop + the_calling_span.offsetHeight + "px";

    the_calling_span.style.fontWeight = "bold";
    the_div.style.display = "inline";
    the_div.sam_the_calling_span = the_calling_span;            // ugly trick here: we save the_calling_span in the_div for samHidePopup
}

// remove the popup
function samUndisplayPopup(the_div_name)
{
    //console.log("UNDISPLAY: " + the_div_name);
    var the_div = document.getElementById(the_div_name);
    if(the_div.style.display == "none") return;    // aha, we actually do not have a div (can happen if they are disabled by preferences)
    the_div.style.right = "0px";
    the_div.style.left = "";
    the_div.style.top = "0px";
    the_div.style.display = "none";
    the_div.sam_the_calling_span.style.fontWeight = "normal";
}

function samIsInPrivateMode()
{
    try
    {
        localStorage.test = Math.random();
    }
    catch(err)
    {
        // in private browsing mode, because localStorage does not work then
        //console.log("Private mode");
        return true;
    }
    //console.log("Public mode");
    return false;
}

function samShowPopup(event, the_calling_span, the_div_name, preferences_const_idx)
{
    // check if preferences says that popups are disabled or not
    var pref_idx = PREFERENCES_CONSTS[preferences_const_idx];
    if(!samIsInPrivateMode())
    {
        var bool_on = localStorage[pref_idx] == "true";
        if(!bool_on) return;
    }

    // if we have a touch device, then do not display the popup, because it has already been handled by ontouchstart
    if("ontouchstart" in document.documentElement)
    {
        event.preventDefault();
        return;
    }

    //console.log("SAM SHOW POPUP");
    samDisplayPopup(the_calling_span, the_div_name);
}

function samHidePopup(the_div_name)
{
    //console.log("SAM HIDE POPUP");
    samUndisplayPopup(the_div_name);
}

//<a href="#theo_rank_rank_by_determinant"
//  ontouchstart="samTouchDownPopup(this,'auto_label_499',4)"
//  ontouchend="samTouchUpPopup()"
//  ontouchcancel="samTouchUpPopup()"
//  onmouseover="samShowPopup(event,this,'auto_label_499',4)"
//  onmouseout="samHidePopup('auto_label_499')"
//  onclick="samTouchClick(event)">Theorem 8.1</a>


// global data for the long touch for popups on tablets and phones
var gLongTouchData = { mLongClickTimer:null, mTheCallingSpan:"", mTheDivName:"", mReachedTimer:false, mGotTouch:false};

function samTouchDownPopup(the_calling_span, the_div_name, preferences_const_idx)
{
    //console.log("CLICK DOWN"); // +  the_calling_span +" div: " + the_div_name + " pref: " + preferences_const_idx );
    // check if preferences says that popups are disabled or not
    var pref_idx = PREFERENCES_CONSTS[preferences_const_idx];
    if(!samIsInPrivateMode())
    {
        var bool_on = localStorage[pref_idx] == "true";
        if(!bool_on) return;
    }

    //console.log("setting up timer");
    const longTouchTime = 500; // ms
    gLongTouchData.mLongClickTimer      = setTimeout(samOnLongTouch, longTouchTime);
    gLongTouchData.mTheCallingSpan      = the_calling_span;
    gLongTouchData.mTheDivName          = the_div_name;
    gLongTouchData.mReachedTimer        = false;
    gLongTouchData.mGotTouch            = true;
}

function samOnLongTouch()
{
    //console.log("YOU HAVE PRESSED FOR 1000 ms --> displaying POPUP!");
    samDisplayPopup(gLongTouchData.mTheCallingSpan, gLongTouchData.mTheDivName);
    gLongTouchData.mReachedTimer = true;
}

function samTouchUpPopup()
{
    //console.log("CLICK UP"); // +  the_calling_span +" div: " + the_div_name);
    if(gLongTouchData.mLongClickTimer) clearTimeout(gLongTouchData.mLongClickTimer);
    return false;
}

function samTouchClick(event)
{
    //console.log("SAM TOUCH CLICK");
    //console.log("mReachedTimer: " + gLongTouchData.mReachedTimer);
    if(gLongTouchData.mReachedTimer)
    {
        // console.log("REACHED TIMER... preventDefault!");
        event.preventDefault();
    }
}


function samSetupPreferences()
{
    var inPrivateMode = samIsInPrivateMode();

    // must check if these have ever been set, if so keep them, otherwise initialize to reasonable value
    var loop = PREFERENCES_CONSTS.length;
    if(!inPrivateMode)
    {
        for(var idx=0; idx < loop; idx++)
        {
            var c = PREFERENCES_CONSTS[idx];
            if(localStorage[c] == null)  localStorage[c] = "true";
        }
    }

    // set up event listener
//    if(window.addEventListener)
//    {
//        window.addEventListener("storage", handle_storage, false);
//    }
//    else    // Internet explorer compatibility (TODO: check if really necessary)
//    {
//        window.attachEvent("onstorage", handle_storage);
//    }

    // now search through the entire DOM structure for elements that need to be updated due to preferences
    // for example, if the use wants the proofs to be invisible when the chapter starts, then those should be updated etc.
    var proofs_on    = true;
    var sections_on  = true;
    var theo_defs_on = true;
    if(!inPrivateMode)
    {
        proofs_on           = localStorage[PREFERENCES_PROOFS_ON] == "true";
        sections_on         = localStorage[PREFERENCES_SECTIONS_ON] == "true";
        theo_defs_on        = localStorage[PREFERENCES_POPUPS_FOR_THEODEFS_ON] == "true";
    }

    //console.log("samSetupPreferences()");
    //console.log("proof_on: " + proofs_on + " <" + localStorage[PREFERENCES_PROOFS_ON] +  ">");
    //console.log("sections_on: " + sections_on + "<" + localStorage[PREFERENCES_SECTIONS_ON] + ">");
    //console.log("the_defs: " + theo_defs_on + "<" + localStorage[PREFERENCES_POPUPS_FOR_THEODEFS_ON] + ">");

    // TODO: fix theo_defs_on?!

    var elems = document.getElementsByTagName("*"); // get all elements of the dom
    loop = elems.length;
    for (var i=0; i < loop; i++)
    {
        // ========== fix the PROOFS and SECTIONS ===========
        if(elems[i].id.indexOf("Proof_no_") > -1)  // look for "Proof_no_",   (why? see glueProof in xform code)
        {
            if(proofs_on)
            {
                elems[i].className = "class_section_div_visible";
                if(i > 0) elems[i-1].style.background = "#ffffff";
            }
            else
            {
                elems[i].className = "class_section_div_hidden";
                if(i > 0) elems[i-1].style.background = "#eeeeee";
            }
        }
        else if(elems[i].id.indexOf("_Section") > -1)
        {
            if(sections_on)
            {
                elems[i].className = "class_section_div_visible";
                if(i > 0) elems[i-1].style.background = "#ffffff";
            }
            else
            {
                elems[i].className = "class_section_div_hidden";
                if(i > 0) elems[i-1].style.background = "#eeeeee";
            }
        }
    }
}

function samPreferencesInit()
{
    var inPrivateMode = samIsInPrivateMode();
    var bool_on, elem;
    samSetupPreferences();

    var loop = PREFERENCES_CONSTS.length;
    for(var idx=0; idx < loop; idx++)
    {
        var c = PREFERENCES_CONSTS[idx];
        var id = PREFERENCES_IDs[idx];
        if(inPrivateMode)
            bool_on = true;
        else
            bool_on = localStorage[c] == "true";
        elem = document.getElementById(id);
        if(elem != undefined) elem.checked = bool_on;
    }
}

function samCheckBoxPreferences(calling_checkbox)
{
    var inPrivateMode = samIsInPrivateMode();
    if(inPrivateMode) return;

    var loop = PREFERENCES_CONSTS.length;
    for(var idx=0; idx < loop; idx++)
    {
        var c = PREFERENCES_CONSTS[idx];
        var id = PREFERENCES_IDs[idx];
        if(calling_checkbox.id == id)
        {
            console.log(calling_checkbox.id);
            if(calling_checkbox.checked == true)
            {
                //console.log("setting to TRUE");
                localStorage[c] = "true";
            }
            else
            {
                //console.log("setting to FALSE");
                localStorage[c] = "false";
            }
            return;         // since we've found the
         }
    }
}


var gBodyTimeout;               // time out for popup terms
// we want to highlight all popup terms if the mouse moves and remove that highlight when the mouse stops
// when the mouse moves, the function below will be called
function bodyHTMLMoveMove(e)
{
    if (!e) var e = window.event;

    //console.log("mouse move:  " + e.pageX + " : " + e.pageY);

    const highlight_color = "#888888";
    var x = document.getElementsByClassName("popupterm_class");
    if(x.length > 0 && x[0].style.color != highlight_color)
    {
        for (var i = 0; i < x.length; i++)
        {
            x[i].style.color = highlight_color;
        }
    }

    clearTimeout(gBodyTimeout);

    gBodyTimeout = setTimeout(function()
    {
        //console.log('Mouse idle for 3 sec');
        const no_highlight_color = "#777777";
        var x = document.getElementsByClassName("popupterm_class");
        if(x.length > 0 && x[0].style.color != no_highlight_color)
        {
            for (var i = 0; i < x.length; i++)
            {
                x[i].style.color = no_highlight_color;
            }
        }
    }, 500);        // if the mouse did not move within 500 ms, then we have put back the no_highlight_color to all popupterms
}
