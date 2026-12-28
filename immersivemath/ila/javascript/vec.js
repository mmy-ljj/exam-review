///////////////////////////////////////////////////////////////////////////////////////////////
// Copyright 2012 Jacob Ström and Tomas Akenine-Möller
///////////////////////////////////////////////////////////////////////////////////////////////
// vector classes for 2D and 3D: add functions as needed
///////////////////////////////////////////////////////////////////////////////////////////////

/**
    creates a new Vec2 (the constructor tag below indicates to WebStorm that it is a constructor)
    @constructor
*/
function Vec2(x, y)
{
    this.x = x;
    this.y = y;
}

Vec2.prototype.set = function(x, y)
{
    this.x = x;
    this.y = y;
};

Vec2.prototype.add = function(v)
{
    return new Vec2(this.x + v.x, this.y + v.y);
};

Vec2.prototype.sub = function(v)
{
    return new Vec2(this.x - v.x, this.y - v.y);
};

Vec2.prototype.dot = function(v)
{
    return this.x * v.x + this.y * v.y;
};

Vec2.prototype.veclength = function()       // length() is already taken by JS
{
    return Math.sqrt( this.x * this.x + this.y * this.y);
};

Vec2.prototype.normalize = function()
{
    var len = Math.sqrt( this.x * this.x + this.y * this.y);
    if(len == 0.0) return;
    var d = 1.0 / len;
    this.x *= d;
    this.y *= d;
};

Vec2.prototype.copy = function()
{
    return new Vec2(this.x, this.y);
};

Vec2.prototype.print = function(text)
{
    console.log(text + " = (" + this.x + ", " + this.y + ")");
};

/**
 creates a new Vec3 (the constructor tag below indicates to WebStorm that it is a constructor)
 @constructor
 */
function Vec3(x, y, z)
{
    this.x = x;
    this.y = y;
    this.z = z;
}

Vec3.prototype.set = function(x, y, z)
{
    this.x = x;
    this.y = y;
    this.z = z;
};

Vec3.prototype.add = function(v)
{
    return new Vec3(this.x + v.x, this.y + v.y, this.z + v.z);
};

Vec3.prototype.sub = function(v)
{
    return new Vec3(this.x - v.x, this.y - v.y, this.z - v.z);
};

Vec3.prototype.dot = function(v)
{
    return this.x * v.x + this.y * v.y + this.z * v.z;
};

Vec3.prototype.cross = function(v)
{
    return new Vec3(this.y*v.z - this.z*v.y, this.z*v.x - this.x*v.z, this.x*v.y - this.y*v.x);
//    return new Vec3(this.z*v.y - this.y*v.z, this.x*v.z - this.z*v.x, this.y*v.x - this.x*v.y);
};

Vec3.prototype.veclength = function()       // length() is already used by JS
{
    return Math.sqrt( this.x * this.x + this.y * this.y + this.z * this.z);
};

Vec3.prototype.normalize = function()
{
    var len = Math.sqrt( this.x * this.x + this.y * this.y + this.z * this.z);
    if(len == 0.0) return;
    var d = 1.0 / len;
    this.x *= d;
    this.y *= d;
    this.z *= d;
};

Vec3.prototype.copy = function()
{
    return new Vec3(this.x, this.y, this.z);
};

Vec3.prototype.print = function(text)
{
    console.log(text + " = (" + this.x + ", " + this.y + ", " + this.z + ")");
};