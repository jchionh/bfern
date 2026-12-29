/**
 * User: jchionh
 * Date: 12/29/24
 * Time: 11:05 PM
 */

// namespace
rb.anim = rb.anim || {};

/**
 * a animation that will translate the ball from start position to end position
 * @param {String} swayElementName
 * @param {number} minimum
 * @param {number} maximum
 * @constructor
 * @extends rb.anim.Anim
 */
rb.anim.SwayAnim = function(swayElementName, minimum, maximum) {
    // call our supper ctor
    rb.anim.Anim.call(this);

    this.progress = 0;
    this.minimum = minimum;
    this.maximum = maximum;
    this.swayElementName = swayElementName;
    this.swayElement = document.getElementById(swayElementName);
    this.swayTextElement = document.getElementById(swayElementName + "Text");

    this.NORMAL_K = 0.04;
    this.MIN_SPEED = 0.0001 * rb.gDevicePixelRatio;
    this.TOP_SPEED = 0.001 * rb.gDevicePixelRatio;

    this.TWEEN_SPEED = 0.02;
    this.speed = 0.001;
};

// perform prototype extend
rb.utils.extend(rb.anim.SwayAnim, rb.anim.Anim);

/**
 * when we're added to the anim manager
 * @override
 */
rb.anim.SwayAnim.prototype.onStart = function() {
    this.swayValue = this.swayElement.value;
};

/**
 * when we're finished and removed
 * @override
 */
rb.anim.SwayAnim.prototype.onStop = function() {
    this.swayValue = this.swayElement.value;
};

/**
 * @override
 * @param {number} dt
 */
rb.anim.SwayAnim.prototype.onUpdate = function(dt) {
    var swayValue = rb.gFernGlobals[this.swayElementName];

    var difference = this.NORMAL_K - swayValue;
    if (Math.abs(difference) < 1e-6)
    {
        return;
    }

    swayValue = rb.anim.tweenEaseOutCubic(swayValue, this.NORMAL_K, this.TWEEN_SPEED);

    // need to move sawy to NORMAL_K
    /*
    if (difference < 0)
    {
        swayValue += this.speed;
        if (swayValue > this.NORMAL_K)
        {
            swayValue = this.NORMAL_K;
        }
    }
    else
    {
        swayValue -= this.speed;
        if (swayValue < this.NORMAL_K)
        {
            swayValue = this.NORMAL_K;
        }
    }
    */

    this.swayElement.value = swayValue;
    this.swayTextElement.innerText = "" + swayValue.toFixed(2);
    rb.gFernGlobals[this.swayElementName] = swayValue;
};

/**
 * @override
 * @returns {boolean}
 */
rb.anim.SwayAnim.prototype.hasEnded = function() {
    return this.progress >= 1.0;
};

