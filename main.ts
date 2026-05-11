input.onButtonPressed(Button.A, function () {
    strip.showRainbow(1, 360)
})
function watering_off () {
    basic.showIcon(IconNames.Happy)
    pins.digitalWritePin(DigitalPin.P2, 0)
}
function init () {
    basic.showIcon(IconNames.Silly)
    OLED.init(128, 64)
    pins.digitalWritePin(DigitalPin.P2, 0)
    strip = neopixel.create(DigitalPin.P9, 10, NeoPixelMode.RGB)
}
function displat_datu () {
    OLED.clear()
    OLED.writeString("soil moisture LeveL")
    OLED.writeNum(Environment.ReadSoilHumidity(AnalogPin.P1))
}
function watering_on () {
    basic.showIcon(IconNames.Sad)
    pins.digitalWritePin(DigitalPin.P2, 1)
}
let strip: neopixel.Strip = null
init()
while (true) {
    displat_datu()
    if (Environment.ReadSoilHumidity(AnalogPin.P1) < 50) {
        watering_on()
    } else {
        watering_off()
    }
    basic.pause(2000)
}
