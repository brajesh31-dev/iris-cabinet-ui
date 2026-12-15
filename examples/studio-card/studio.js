import {calculate as calculateCrop} from '../../crop-lens/crop-lens.js';
import {calculate as calculateDensity} from '../../density-stack/density-stack.js';

const crop = document.querySelector('iris-crop-lens');
const density = document.querySelector('iris-density-stack');
const readout = document.querySelector('#readout');
const print = document.querySelector('#print');

function update() {
  // Public copied inputs and pure calculation: never depend on the drawing or a shadow path.
  const frame = calculateCrop(crop.value);
  const stack = calculateDensity(density.value);
  const framing = frame ? `Crop ${frame.factor.toFixed(2)}× · Equivalent ${frame.equivalent.toFixed(1)} mm` : 'Enter valid framing inputs';
  const filter = stack ? `${stack.stops.toFixed(1)} stops · Nominal shutter ${stack.shutter.toFixed(1)} ms` : 'Enter valid filter inputs';
  const value = framing + ' / ' + filter;
  if (readout.value !== value) readout.value = value;
  print.disabled = !frame || !stack;
}
// Native input bubbles from the control so the host also observes edits that become invalid.
for (const component of [crop,density]) component.addEventListener('input', update);
print.addEventListener('click', () => window.print());
update();
