/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Aarav Singhal
 * Created on: Sep 2025
 * This program shows the temperature in Kelvin
*/
// At start, clear screen then show smiley face
basic.clearScreen()
basic.showIcon(IconNames.Ghost)

input.onButtonPressed(Button.A, function () {
    // read Celsius temperature
    let tempC = input.temperature()
    // convert to Kelvin
    let tempK = tempC + 273
    // show in Kelvin
    basic.showNumber(tempK)
    // return to smiley face after
    basic.showIcon(IconNames.Happy)
})
