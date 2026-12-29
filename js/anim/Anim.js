/**
 * User: jchionh
 * Date: 6/23/13
 * Time: 10:09 AM
 */

// namespace
rb.anim = rb.anim || {};

/**
 * this is the base anim object that other specific
 * animations will extend from
 * @constructor
 */
rb.anim.Anim = function() {
};

/**
 * called when an anim is started and addede to the list
 */
rb.anim.Anim.prototype.onStart = function() {

};

/**
 * the anim's update call
 * @param {number} dt
 */
rb.anim.Anim.prototype.onUpdate = function(dt) {

};

/**
 * called when anim has ended and removed from the list
 */
rb.anim.Anim.prototype.onStop = function() {

};

/**
 * this is that the anim manager uses to determine whether to stop an anim.
 * @returns {boolean}
 */
rb.anim.Anim.prototype.hasEnded = function() {
    return true;
};

/**
 * start the anim by adding it to the anim manager
 */
//rb.anim.Anim.prototype.start = function() {

//};

/**
 * stop the anim
 */
//rb.anim.Anim.prototype.stop = function() {

//};