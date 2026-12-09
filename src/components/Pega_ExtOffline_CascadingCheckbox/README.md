# Cascading Checkbox

## Overview

Checkbox field component to be linked with Boolean property.
Can have specified list of dependent Boolean properties ("Dependent Checkboxes" parameter) which will be updated together with one linked to this component.
Beside that behaves like standard checkbox. Can be used together with expression making it disabled when "parent" checkbox is selected 

## Example
- .IsLabrador - configured with Dependent Checkboxes: .IsDog,.IsMammal,.IsAnimal
- .IsDog      - configured with Dependent Checkboxes: .IsMammal,.IsAnimal and disabled when .IsLabrador==true
- .IsMammal   - configured with Dependent Checkboxes: .IsAnimal disabled when .IsDog==true
- .IsAnimal   - configured with no Dependent Checkboxes disabled when .IsMammal==true

when .IsDog selected - .IsMammal,.IsAnimal will be selected and disabled  
when .IsDog unselected - .IsMammal,.IsAnimal will be unselected and enabled 


