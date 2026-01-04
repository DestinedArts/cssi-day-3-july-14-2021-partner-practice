// Name any p5.js functions we use in `global` so Glitch can recognize them.
/* global
 *    HSB, background, color, colorMode, createCanvas, ellipse, fill, height, line, mouseX,
 *    mouseY, noStroke, stroke, text, width, sat, bright, color2Hue
 */

// We'll use variables for most of our colors in this code-along.
let backgroundColor, color1, color2, color3, color4, color5, color3Hue, color4Hue, color5Hue, width, height;
let image1;
let image2;

function setup() {
  // Canvas & color settings
  createCanvas(400, 400);
  colorMode(HSB, 360, 100, 100); // Look this up in the reference if you're curious about what it does! :)
  noStroke();

  // When used with three arguments, the function takes, in this order:
  // HUE - 0 to 360 degrees on a color wheel - 0 is red, 120 is green and 240
  //       is blue.
  // SATURATION - 0 is no color (greyscale), and 100 is as bold as possible.
  // BRIGHTNESS - 0 is no light (black), and 100 is as bright as possible.
  sat = 50;
  bright = 100;
  color2Hue = 120;
  color3Hue = 203;
  color4Hue = 30;
  color5Hue = 355;
  color1 = color(0, sat, bright);
  color2 = color(color2Hue, sat, bright);
  color4 = color(color4Hue ,sat, bright)
  color5 = color(color5Hue ,sat, bright)
  width = 400;
  height = 400;
  
  // When used with only one argument, the color mode is greyscale.
  // 0 is black and 100 is white.
  color3 = color(20);
  backgroundColor = color(100);
  
  image1 = loadImage("https://cdn.glitch.com/6a8ac0b0-cb96-4a1b-a675-dfbd7def6a10%2F67586673.webp?v=1626296430615");
  image2 = loadImage("https://cdn.glitch.com/6a8ac0b0-cb96-4a1b-a675-dfbd7def6a10%2FC96B99B6-14E5-4C79-892143C9FF5BD7C6_source.jpg?v=1626296959335");
}

function draw() {
  background(backgroundColor);
  
  // Hey let's color things for night mode
  if (mouseX > 200 && mouseY < 200) {
    nightMode();
  } else if(mouseX > 200 && mouseY > 200) {
    lightMode();
  } else if(mouseX < 200 && mouseY > 200) {
    mode3();
  } else {
    mode4();
  }
  
  // Call our very own custom function
  drawCenterLine();
  drawHorizontalLine();

  // Draw the red circle
  fill(color1);
  ellipse((0.25 * width), (0.25 * height), 50);
  tint(color1);
  image(image1, (0.25 * width) - 25, (0.25 * height) - 25, 50, 50);
  
  // Draw the blue circle
  fill(color2);
  ellipse((0.75 * width), (0.25 * height), 50);
  
  // Draw the [] circle
  fill(color4)
  ellipse((0.25 * width), (0.75 * height), 50)

  // Draw the [] circle
  fill(color5)
  ellipse((0.75 * width), (0.75 * height), 50)
  tint(color5);
  image(image2, (0.75 * width) - 25, (0.75 * height) - 25, 50, 50);
  
  // Draw grey circle and the text "Flip the switch"
  fill(color3);
  ellipse(mouseX, mouseY, 50);
  text("Flip the switch", 20, 20);
}

// This is our very own custom function!
function drawCenterLine() {
  // This function will turn stroke on, draw the line, and then turn stroke
  // back off.
  // Remember a line segment in p5.js has four arguments: x1, y1, x2, y2
  stroke(color3);
  line(200, 0, 200, 400);
  noStroke();
}

function drawHorizontalLine()
{
  stroke(color3);
  line(0,200,400,200);
  noStroke();
}


function nightMode()
{
  backgroundColor = color(20);
  color1 = color(color2Hue, sat, bright);
  color2 = color(0, sat, bright);
  color3 = color(100)
  color4 = color(color3Hue, sat, bright);
  color5 = color(color4Hue, sat, bright);
}

function lightMode()
{
  backgroundColor = color(100);
  color1 = color(0, sat, bright);
  color2 = color(color2Hue, sat, bright);
  color3 = color(0)
  color4 = color(color4Hue ,sat, bright)
  color5 = color(color5Hue ,sat, bright)
}

function mode3()
{
  backgroundColor = color(360, sat, bright);
  color1 = color(50, sat, bright);
  color2 = color(111, sat, bright);
  color3 = color(30)
  color4 = color(84 ,sat, bright)
  color5 = color(234 ,sat, bright)
}

function mode4()
{
  backgroundColor = color(50, bright, sat);
  color1 = color(0, sat, bright);
  color2 = color(242, sat, bright);
  color3 = color(44, sat, bright)
  color4 = color(234 ,sat, bright)
  color5 = color(44 ,sat, bright)
}
