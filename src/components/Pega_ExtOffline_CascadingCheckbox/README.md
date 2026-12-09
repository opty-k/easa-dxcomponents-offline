# Cascading Checkbox

## Overview

Checkbox field component to be linked with Boolean property.
Can have specified list of dependent Boolean properties ("Dependent Checkboxes" parameter) which will be updated together with one linked to this component.
Beside that behaves like standard checkbox.

## Example
- .IsLabrador - configured with Dependent Checkboxes: .IsDog,.IsMammal,.IsAnimal
- .IsDog      - configured with Dependent Checkboxes: .IsMammal,.IsAnimal
- .IsMammal   - configured with Dependent Checkboxes: .IsAnimal
- .IsAnimal   - configured with no Dependent Checkboxes

when .IsDog selected - .IsMammal,.IsAnimal will be selected also  
when .IsDog unselected - .IsMammal,.IsAnimal will be unselected also


