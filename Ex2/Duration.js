class Duration {
    /**
   * Total duration in seconds.
   * @type {number}
   * @private
   */
    _totalSeconds;
    /**
   * Creates a new Duration object.
   * @param {number} [seconds=0] - The number of seconds.
   */
    constructor(seconds) {
        // YOUR CODE
        this._totalSeconds = seconds
    }
    /**
    * Creates a new Duration from a number of minutes and seconds.
    * @param {number} [minutes=0] - The number of minutes.
    * @param {number} [seconds=0] - The number of seconds.
    * @returns {Duration} A new Duration instance.
    */
    static fromMinutesAndSeconds(minutes = 0, seconds = 0) {
        // YOUR CODE
        return new Duration((minutes*60+seconds))
    }

    toString = () => {
        console.log(Math.floor(this._totalSeconds/60) + "mn " + this._totalSeconds%60 +"s")
    }


        /**
    * Returns a new Duration by adding another duration.
    * @param {Duration} other - Another duration to add.
    * @returns {Duration} A new Duration representing the sum.
    */
    plus = (other) => {
    // YOUR CODE
        const totalSecondPlusTogether = this._totalSeconds + other._totalSeconds
        return new Duration(totalSecondPlusTogether)
    }
    /**
     * Returns a new Duration by adding another duration.
    * @param {Duration} other - Another duration to add.
    * @returns {Duration} A new Duration representing the abbstraction.
    */
    minus = (other) => {
    // YOUR CODE
        const totalSecondMinusTogether = this._totalSeconds - other._totalSeconds
        return new Duration(totalSecondMinusTogether)
    }


}





export default Duration