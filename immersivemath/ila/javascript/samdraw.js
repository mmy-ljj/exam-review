///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Str�m and Tomas Akenine-M�ller
///////////////////////////////////////////////////////////////////////////////////////////////
// misc rendering helper functions and constants
///////////////////////////////////////////////////////////////////////////////////////////////

const BLACK_COLOR             = "rgb(0,0,0)";
const GRAY_COLOR              = "rgb(150,150,150)";
const LIGHT_GRAY_COLOR        = "rgba(150,150,150,0.5)";
const ANGLE_COLOR             = "rgb(0,150,0)";
const WHITE_COLOR             = "rgb(255,255,255)";
const HIGHLIGHT_VECTOR_COLOR  = "rgb(0,0,220)";
const HIGHLIGHT_VECTOR2_COLOR = "rgb(0,150,220)";
const HIGHLIGHT_VECTOR3_COLOR = "rgb(0,200,200)";
const RED_COLOR               = "rgb(200,0,0)";
const GREEN_COLOR             = "rgb(0,150,0)";
const BLUE_COLOR              = "rgb(0,0,200)";
const YELLOW_COLOR              = "rgb(200,200,0)";
const LIGHT_RED_COLOR         = "rgb(230,100,100)";
const LIGHT_GREEN_COLOR       = "rgb(120,220,120)";
const LIGHT_BLUE_COLOR        = "rgb(120,120,250)";
const LIGHT_YELLOW_COLOR      = "rgb(250,250,120)";
const DARK_BLUE_COLOR         = "rgb(0,0,80)";
const PLANE_BORDER_COLOR      = "rgb(100,150,250)";
const PLANE_COLOR_ALPHA       = "rgba(200,230,255,0.75)";
const PLANE_BORDER_COLOR_GRAY = "rgb(150,150,150)";
const PLANE_COLOR_ALPHA_GRAY  = "rgba(230,230,230,0.75)";

const COPYRIGHT_STRING        = String.fromCharCode(169);           // in unicode.

function samRenderDashedLinePixelCoordinates(ctx, x0, y0, x1, y1, color, linewidth, line_len, space_len)
{
    var dx = x1 - x0;
    var dy = y1 - y0;
    var px,py;

    var totlen = Math.sqrt(dx*dx + dy*dy);
    var dirx = dx/totlen;
    var diry = dy/totlen;
    var curlen = 0.0;

    ctx.lineWidth = linewidth;
    ctx.strokeStyle =  color;
    ctx.beginPath();

    var spacex = dirx * space_len;
    var spacey = diry * space_len;
    dirx *= line_len;
    diry *= line_len;
    var X = x0;
    var Y = y0;
    while(true)
    {
        ctx.moveTo(X, Y);
		curlen += line_len;
		if(curlen >= totlen)
        {
            ctx.lineTo(x1, y1);     // we're done
            break;
        }
        X += dirx;
        Y += diry;
        ctx.lineTo(X, Y);
        X += spacex;
        Y += spacey;
   		curlen += space_len;
		if(curlen >= totlen) break;
    }
    ctx.stroke();
}

// render an arrow using the coordinate system of the "paper", i.e., not in pixel coordinates

function samRenderLine(canvas, ctx, x0, y0, x1, y1, color, linewidth,
					   has_arrow_head, is_dashed, dash_fill_len, dash_space_len)
{
    var pos0 = samToPixelCoord(canvas, x0, y0);				// transform to pixel coordinates
    var pos1 = samToPixelCoord(canvas, x1, y1);				// transform to pixel coordinates

	dash_fill_len = dash_fill_len * gScaleFactor;
	dash_space_len = dash_space_len * gScaleFactor;
    samRenderLinePixelCoordinates(ctx, pos0.x, pos0.y, pos1.x, pos1.y,  color, linewidth,
								  has_arrow_head, is_dashed, dash_fill_len, dash_space_len);
}

// render an arrow using the pixel coordinate system of the canvas
//function samRenderArrowPixelCoordinates(ctx, x0, y0, x1, y1, color, linewidth)
function samRenderLinePixelCoordinates(ctx, x0, y0, x1, y1, color, linewidth, has_arrow_head, is_dashed, dash_fill_len, dash_space_len)
{
    var scaledLineWidth = linewidth * gPointScale;
    var arrowHeadLength = 12 * gPointScale;
    ctx.lineWidth = scaledLineWidth;
    ctx.strokeStyle =  color;
    ctx.beginPath();
    var len = Math.sqrt((x1-x0)*(x1-x0) + (y1-y0)*(y1-y0));
    var dirx, diry, endx, endy;

    if(len > 0.0)
    {
        dirx = (x1-x0)/len;
        diry = (y1-y0)/len;
        if(has_arrow_head) len = len - arrowHeadLength + 1;
        if(len<0)
        {
            has_arrow_head = false;     // line is too short to display arrow...
            len = 0;
        }
        endx = x0 + len*dirx;
        endy = y0 + len*diry;
    }
    else
    {
        // if len == 0.0 then do not render arrow head
        has_arrow_head = false;
        endx = x1;
        endy = y1;
    }

    if(is_dashed)
    {
        samRenderDashedLinePixelCoordinates(ctx, x0, y0, endx,endy, color, scaledLineWidth, dash_fill_len, dash_space_len);
    }
    else
    {
        ctx.moveTo(x0, y0);
        ctx.lineTo(endx, endy);
        ctx.stroke();
    }
	
    if(has_arrow_head)
    {
        var px = x1 - dirx * arrowHeadLength;
        var py = y1 - diry * arrowHeadLength;

        var nx = -diry * arrowHeadLength * 0.3;
        var ny = +dirx * arrowHeadLength * 0.3;

		// render arrow head
		var offset = Math.PI * 0.1;
		ctx.fillStyle =  color;  
    	ctx.moveTo(x1, y1);
    	ctx.lineTo(px + nx, py + ny);
    	ctx.lineTo(px - nx, py - ny);
    	ctx.closePath();
    	ctx.fill();
    }
}

function samRenderCircle(canvas, ctx, center_x, center_y, radius, linewidth, linecolor, fillcolor, bFilled)
{
    var center = samToPixelCoord(canvas, center_x, center_y);				// transform to pixel coordinates
    ctx.beginPath();
    ctx.arc(center.x, center.y, radius, 0, Math.PI * 2.0, true);
    ctx.closePath();
    if(bFilled)
    {
        ctx.fillStyle = fillcolor;
        ctx.fill();
    }
    if(linewidth > 0.0)
    {
        ctx.lineWidth = linewidth * gPointScale;
        ctx.strokeStyle = linecolor;
        ctx.stroke();
    }
}
function samRenderBlackPixel(canvas, ctx, center_x, center_y)
{
    var center = samToPixelCoord(canvas, center_x, center_y);				// transform to pixel coordinates

    var r = 0;
    var g = 0;
    var b = 0;
    var a = 255;
    ctx.fillStyle = "rgba("+r+","+g+","+b+","+(a/255)+")";
    ctx.fillRect( center.x, center.y, 1, 1 );
}

// this function was just copied from Tomas' test program... make better later...
function samRenderArc(canvas, ctx, center_x, center_y, x1, y1, x2, y2, radius, color, linewidth)
{
    var center = samToPixelCoord(canvas, center_x, center_y);				// transform to pixel coordinates
    // convert radius in paper coordinates to pixel coordinates
    var radius_tmp_in_pixels = samToPixelCoord(canvas, radius, 0.0);
    var zero_tmp_in_pixels = samToPixelCoord(canvas, 0, 0.0);
    var radius_in_pixels = radius_tmp_in_pixels.x - zero_tmp_in_pixels.x;

    ctx.lineWidth = linewidth  * gPointScale;
    var nx = - (y1 - center_y);
    var ny = x1 - center_x;
    var d = -nx*center_x - ny*center_y;
    // line eq from center to x1,y1 is: (nx,ny) *(px py) +d
    var signed_dist = nx*x2 + ny*y2 + d;
    var startAngle = -Math.atan2(y1-center_y, x1-center_x);
    var endAngle = -Math.atan2(y2-center_y, x2-center_x);

    ctx.beginPath();
    ctx.arc(center.x, center.y, radius_in_pixels, startAngle, endAngle, signed_dist >= 0 );
    ctx.strokeStyle = color;
    ctx.stroke();
}


// TODO OPT:
// input handlers should be as quick as possible
// lots of good stuff at:
// https://developers.google.com/web/fundamentals/performance/rendering/optimize-javascript-execution?hl=en

function samToPixelCoord(canvas, inX, inY)
{
    var simple2D = canvas.mSamObj.mSamIllustration3DObj;
    var drawableWidth = simple2D.mDrawableCanvasWidth * gScaleFactor;
    var xstart = (canvas.width - drawableWidth) * 0.5;
    var x = simple2D.mDrawableWidthDivX * gScaleFactor * (inX - simple2D.mMinXsquares) + xstart;
    var y = simple2D.mDrawableHeightDivY * gScaleFactor * (simple2D.mMaxYsquares - inY);
    return {x : x, y : y};
}

function samToPixelCoordEquations(canvas, inX, inY)
{
    var simple2D = canvas.mSamObj.mSamIllustration3DObj;
    var x = simple2D.mDrawableWidthDivX *  (inX - simple2D.mMinXsquares) + simple2D.mCanvasOffsetLeft;
    var y = simple2D.mDrawableHeightDivY * (simple2D.mMaxYsquares - inY) + simple2D.mCanvasOffsetTop;
    return {x : x, y : y};
}

function samToPaperCoord(canvas, inX, inY)
{
    var simple2D = canvas.mSamObj.mSamIllustration3DObj;
    var maxX = simple2D.mMaxXsquares;
    var minX = simple2D.mMinXsquares;
    var maxY = simple2D.mMaxYsquares;
    var minY = simple2D.mMinYsquares;
    var drawableWidth = simple2D.mDrawableCanvasWidth * gScaleFactor;
    var drawableHeight = simple2D.mDrawableCanvasHeight * gScaleFactor;
    var xstart = (canvas.width - drawableWidth)/2;
    var x = ((inX - xstart)/(drawableWidth)) * (maxX-minX) + minX;
    var y = ((drawableHeight - inY)/(drawableHeight)) * (maxY-minY) + minY;
    return {x : x, y : y};
}

// a function that makes the canvas get rounded corners.... (just for the looks)
// need to be called after everything has been rendered (since the upper corners) is drawing
// over what you have drawn in order to erase out the corners
function samRenderRoundedCanvasCorners(canvas, ctx)
{
    // perhaps these two parameters should be settable by the SamObj?
    var radius = 10;
    var linewidth = 1.0;

    var half_lw = 0.5 * linewidth;
    ctx.fillStyle = "rgb(255,255,255)";
    ctx.beginPath();
    ctx.arc(radius+half_lw, radius+half_lw, radius+half_lw, Math.PI, Math.PI * 1.5, false);
    ctx.lineTo(0, 0);
    ctx.lineTo(0, radius);
    ctx.closePath();
    ctx.fill();     // did not suffice to do a single fill() at the end... :( look into again?!)

    ctx.beginPath();
    ctx.arc(canvas.width - radius -half_lw, radius+half_lw, radius+half_lw, Math.PI * 1.5, Math.PI * 2.0, false);
    ctx.lineTo(canvas.width, 0);
    ctx.lineTo(canvas.width-radius-half_lw, 0);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(radius+half_lw, canvas.height-radius-half_lw, radius+half_lw, Math.PI*0.5, Math.PI, false);
    ctx.lineTo(0, canvas.height-radius-half_lw);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(canvas.width - radius- half_lw, canvas.height-radius-half_lw, radius+half_lw, 0.0, Math.PI * 0.5, false);
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(canvas.width, canvas.height - radius-half_lw);
    ctx.closePath();
    ctx.fill();


    ctx.beginPath();
    ctx.arc(canvas.width - radius - half_lw, canvas.height - radius - half_lw, radius, 0.0, Math.PI * 0.5, false);
    ctx.arc(radius + half_lw, canvas.height - radius - half_lw, radius, Math.PI * 0.5, Math.PI, false);
    ctx.arc(radius+half_lw, radius+half_lw, radius, Math.PI, Math.PI * 1.5, false);
    ctx.arc(canvas.width - radius - half_lw, radius+half_lw, radius, Math.PI * 1.5, Math.PI * 2.0, false);
    ctx.closePath();
    ctx.strokeStyle = "rgb(230,230,230)";
    ctx.stroke();
}

function samRenderAnimationStepCircles(canvas, ctx, cur_step, max_steps)
{
    var w = canvas.width;
    var h = canvas.height;
    var radius  = 5;
    var y = h - 2*radius;
    var x = w*0.5 - (4*radius*(max_steps-1))*0.5;

    for(var q=0; q<max_steps; q++)
    {
        ctx.beginPath();
        ctx.arc(x, y , 5, 0, Math.PI * 2.0, false);
        ctx.closePath();
        if(q==cur_step) ctx.fillStyle = "rgb(150,150,150)";
        else            ctx.fillStyle = "rgb(220,220,220)";
        x += 4*radius;
        ctx.fill();             // note: cannot move this outside the loop...
    }
}

// note: we can handle '\n' as newlines here, but they need to be surrounded by spaces!
function SamRenderWrappedText(ctx, text, startX, startY, lineHeight, maxWidth)
{
    var words = text.split(' ');
    var currentLine = 0;
    var idx = 0;
    var current_str = "";
    var numwords_per_currentline = 0;

    while(idx < words.length)
    {
        var str = words[idx] + " ";   // get i:th word in "words" + add a space
        var w = ctx.measureText(current_str + str).width;
        numwords_per_currentline++;

        if(w > maxWidth || words[idx]=="\n")
        {
            ctx.fillText( current_str, startX, startY + (lineHeight*currentLine) );
            currentLine++;
            current_str="";
            if(numwords_per_currentline==1 || words[idx]=="\n") idx++
            numwords_per_currentline = 0;
//            if(words[idx]=="\n") idx++;
        }
        else
        {
            current_str = current_str + str;
            idx++;
        }
    }
    ctx.fillText( current_str, startX, startY + (lineHeight*currentLine) );
}

// same function as SamRenderWrappedText() except, this one just counts the number of lines needed

 function SamCountedNumberOfTextLinesInWrappedText(ctx, text, maxWidth)
{
    //text = "The vector of the ball is its velocity, consisting of an orientation and speed, here visualized as an arrow.";
    //maxWidth = 44;
//    console.log("SamCountedNumberOfTextLinesInWrappedText");
    var words = text.split(' ');
    var currentLine = 0;
    var idx = 0;
    var numwords_per_currentline = 0;
    var current_str = "";
    if(text == "") return 0;
 //   console.log("text: " + text);
 //   console.log("maxWidth: " + maxWidth);
    //for(var q=0; q<words.length; q++) console.log(q+": " + words[q]);
    while(idx < words.length)
    {

        var str = words[idx] + " ";   // get i:th word in "words" + add a space
        var w = ctx.measureText(current_str + str).width;
        numwords_per_currentline++;
 //       console.log("w = ", w);
        if(w > maxWidth || words[idx]=="\n")
        {
            currentLine++;
            current_str="";
            if(numwords_per_currentline==1 || words[idx]=="\n") idx++
            numwords_per_currentline = 0;
            //if(words[idx]=="\n") idx++;
        }
        else
        {
            current_str = current_str + str;
            idx++;
        }
    }
//    console.log("DONE: result: " + currentLine+1);
    return currentLine+1;
}

// the arguments are not truly percentages, but rather percentages/100
function SamRenderTextBox(canvas, ctx, startXPercentage, startYPercentage, widthPercentage, heightPercentage,
                          titletext, titlefont, maintext, mainfont, alphabox, globalalpha)
{
    var hasTitle = titletext == "" ? 0 : 1;
    var lineheight = 20;
    var cw = canvas.width;
    var ch = canvas.height;
    var w = Math.ceil(cw * widthPercentage);
    var sx = Math.ceil(cw * startXPercentage) + 0.5;    // adding 0.5 so we end up in the center of a pixel
    var sy = Math.ceil(ch * startYPercentage) + 0.5;

    // need to set these in order to get correct number of lines in the SamCountedNumberOfTextLinesInWrappedText()
    ctx.font = mainfont;
    ctx.textAlign = "left";
    var numLinesInText = SamCountedNumberOfTextLinesInWrappedText(ctx, maintext, w-10);
    numLinesInText += hasTitle;

    var h = Math.ceil(lineheight * numLinesInText);
    var ex = sx + w;
    var ey = sy + h;
/*
    ctx.shadowOffsetX = 5;
    ctx.shadowOffsetY = 5;
    ctx.shadowBlur    = 4;
    ctx.shadowColor   = "rgba(50,50,50,0.95)";
*/
    ctx.fillStyle = "rgba(100,140,250," + (alphabox*globalalpha) + ")";
    ctx.fillRect(sx, sy, w, h);

    ctx.shadowColor   = "rgba(0,0,0,0.0)";      // turn off shadows

    ctx.strokeStyle = "rgba(50,70,125," + (globalalpha) + ")";
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, sy);
    ctx.lineTo(ex, ey);
    ctx.lineTo(sx, ey);
    ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = "rgba(0,0,0," + globalalpha + ")";
    ctx.textBaseline = "top";

    if(hasTitle)
    {
        ctx.font = titlefont;
        ctx.textAlign = "center";
        ctx.fillText(titletext, (sx+ex)*0.5, sy+1);
    }
    ctx.font = mainfont;
    ctx.textAlign = "left";

    SamRenderWrappedText(ctx , maintext, sx+5, sy +1 + lineheight * hasTitle , lineheight, w-10);

    return {sx:sx, sy:sy, ex:ex, ey:ey};
}

// the arguments are not truly percentages, but rather percentages/100
function SamRenderTextBoxTMP(canvas, ctx, startXPercentage, startYPercentage, widthPercentage, heightPercentage,
                          titletext, titlefont, maintext, mainfont, textcolor, linecolor, backgroundcolor)
{
    var hasTitle = titletext == "" ? 0 : 1;
    var lineheight = 20;
    var cw = canvas.width;
    var ch = canvas.height;
    var w = Math.ceil(cw * widthPercentage);
    var sx = Math.ceil(cw * startXPercentage) + 0.5;    // adding 0.5 so we end up in the center of a pixel
    var sy = Math.ceil(ch * startYPercentage) + 0.5;

    // need to set these in order to get correct number of lines in the SamCountedNumberOfTextLinesInWrappedText()
    ctx.font = mainfont;
    ctx.textAlign = "left";
    var numLinesInText = SamCountedNumberOfTextLinesInWrappedText(ctx, maintext, w-10);
    numLinesInText += hasTitle;

    var h = Math.ceil(lineheight * numLinesInText)+10;
    var ex = sx + w;
    var ey = sy + h;
    /*
     ctx.shadowOffsetX = 5;
     ctx.shadowOffsetY = 5;
     ctx.shadowBlur    = 4;
     ctx.shadowColor   = "rgba(50,50,50,0.95)";
     */
    ctx.fillStyle = backgroundcolor;
    ctx.fillRect(sx, sy, w, h);

    ctx.shadowColor   = "rgba(0,0,0,0.0)";      // turn off shadows

    ctx.strokeStyle = linecolor;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, sy);
    ctx.lineTo(ex, ey);
    ctx.lineTo(sx, ey);
    ctx.closePath();
    ctx.stroke();

    ctx.fillStyle = textcolor;
    ctx.textBaseline = "top";

    if(hasTitle)
    {
        ctx.font = titlefont;
        ctx.textAlign = "center";
        ctx.fillText(titletext, (sx+ex)*0.5, sy+1);
    }
    ctx.font = mainfont;
    ctx.textAlign = "left";

    SamRenderWrappedText(ctx , maintext, sx+5, sy +1 + lineheight * hasTitle , lineheight, w-10);

    return {sx:sx, sy:sy, ex:ex, ey:ey};
}

function samRenderFigureNumberAndCameraIcon(ctx, figure_number, hasCameraMovement, illustration)
{
    ctx.font = gScaledFontSans;
    ctx.textAlign="left";
    ctx.textBaseline="top";
    ctx.fillStyle="rgb(68,136,187)";    // 4488bb
    ctx.fillText(figure_number, 8, 8);
    //console.log("string: " + figure_number);
    var y = 8 + gScaledFontSizePt*1.3333;       // times 1.333 to get pt to pixels
    if(hasCameraMovement)
    {
        const scale_y = 0.35;
        var txtlen = ctx.measureText(figure_number).width;
        var radius = gClickTestRadius*gScaleFactor;

        // Add a distance to figure number. radius/2 will put the camera icon
        // and the figure number right next to each other. Therefore we put
        // another radius/2 to get some space. All in all, radius pixels away.
        y += radius; 

        // Later we will use ctx.scale on the y-coordinate. This means that
        // we have to divide with scale_y so that we end up in the correct
        // y-position.
        y /= scale_y;

        var x = 8 +  0.5 * txtlen;
        if(txtlen == 0)
        {
            x = radius + 5; // fix for when there is not number (such as for the index.html)
            y = radius + 20;
        }
        illustration.mParentCanvas.mSamObj.mCameraIconX = x;
        illustration.mParentCanvas.mSamObj.mCameraIconY = y*scale_y;
	    var now = new Date().getTime();                 // in milliseconds
        var only_milliseconds = now - Math.floor(now/1000)*1000; // last three digits

        if(illustration.mParentCanvas.mSamObj.mIsRotating != 1 || only_milliseconds > 500)
        {
            ctx.save();                    // save state on stack
            ctx.lineWidth = 1.5 * gPointScale;
            ctx.strokeStyle = "rgb(68,136,187)";
            ctx.scale(1.0, scale_y);
            ctx.beginPath();
            ctx.arc(x, y, radius, Math.PI*1.25, Math.PI * 1.5, true);
            ctx.stroke();

            ctx.beginPath();
    	    ctx.moveTo(x, y-radius);
    	    ctx.lineTo(x + radius*0.45, y-radius + radius*0.65);
    	    ctx.lineTo(x + radius*0.55, y-radius - radius*0.15);
    	    ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    }

    if(illustration.mVideoLink != "")           // does the illustration have a video?
    {

        if(gYoutubeIconImage != undefined && gYoutubeIconImage.width >=0 && gYoutubeIconImage.height >=0)     // did the icon image load?
        {
            ctx.save();
            var gx = illustration.mParentCanvas.width -(gScaleFactor*gYoutubeIconImage.width/2) - 12;
            var gy = 12;
            illustration.mVideoIconX = gx;
            illustration.mVideoIconY = gy;
            ctx.translate(gx, gy);
            ctx.drawImage(gYoutubeIconImage, 0.0, 0.0, gScaleFactor*gYoutubeIconImage.width/2, gScaleFactor*gYoutubeIconImage.height/2);
            ctx.restore();
       }
    }
}
