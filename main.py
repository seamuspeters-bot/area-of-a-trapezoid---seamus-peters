Area = 0
Base = 0
Base_1 = 0
Height = 0
game.splash("What is your Base?")
Base = game.ask_for_number("")
game.splash("What is your second Base?")
Base_1 = game.ask_for_number("")
game.splash("What is your height?")
Height = game.ask_for_number("")
Calculation_One = Base + Base_1
Calculation_Two = Calculation_One / 2
Area = Calculation_Two * Height
game.splash("Your Area is")
game.splash(Area)