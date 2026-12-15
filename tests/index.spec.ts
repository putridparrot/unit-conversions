import { readdirSync } from 'fs';
import { join } from 'path';
import * as units from '../index';

it('Exports every category', () => {
    const categories = readdirSync(join(__dirname, '../src')).map(file => file.replace('.ts', ''));

    expect(Object.keys(units).sort()).toEqual(categories.sort());
});
