let Area = 0
let Base = 0
let Base_1 = 0
let Height = 0
game.splash("What is your Base?")
Base = game.askForNumber("")
game.splash("What is your second Base?")
Base_1 = game.askForNumber("")
game.splash("What is your height?")
Height = game.askForNumber("")
let Calculation_One = Base + Base_1
let Calculation_Two = Calculation_One / 2
Area = Calculation_Two * Height
game.splash("Your Area is")
game.splash(Area)
