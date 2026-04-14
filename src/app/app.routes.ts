import { Routes } from '@angular/router';

import { HomeComponent } from './home.component';
import { AboutComponent } from './about.component';
import { CounterToolComponent } from './counter-tool.component';
import { CalcToolComponent } from './calc-tool.component';

export const routes: Routes = [
    // 'full' means that the path must match the URL exactly
    {path: '', component: HomeComponent, pathMatch: 'full'},
    
    //path must start with about
    {path: 'about', component: AboutComponent},
    
    //path must start with about
    {path: 'counter', component: CounterToolComponent},  

    //path must start with about
    {path: 'calcTool', component: CalcToolComponent}       
];
