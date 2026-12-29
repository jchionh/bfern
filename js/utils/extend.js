/**
 * User: jchionh
 * Date: 2/20/13
 * Time: 11:40 PM
 */
// create namespace
rb.utils = rb.utils || {};

/**
 * implement the extend using prototype inheritance extend method
 * @param {Object} newObject the derived object
 * @param {Object} baseObject the base object to derive from
 */
rb.utils.extend = function(newObject, baseObject) {
    newObject.prototype = new baseObject();
    newObject.prototype.constructor = newObject;
};
