// src/a2ui-init.js
import {componentRegistry} from '@a2ui/lit/ui';
import { MyButton } from './elements/my-button.js';
import { MyInput } from './elements/my-input.js';
import { MyCard } from './elements/my-card.js';

export function registerMyComponents() {
  // Register components with their A2UI type interface
  componentRegistry.register('MyButton', MyButton, 'my-button');
  
  componentRegistry.register('MyInput', MyInput, 'my-input');
  
  componentRegistry.register('MyCard', MyCard, 'my-card');

  console.log('Custom A2UI components registered.');
}
