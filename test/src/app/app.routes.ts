import { Routes } from '@angular/router';
import { Home } from './home/home';
import { District } from './district/district';
import { Contactus } from './contactus/contactus';
import { Carousel } from './carousel/carousel';
import { Cards } from './cards/cards';

export const routes: Routes = [

    {
        path: '' , component: Home

    },
    {
        path: 'District' , component: District
        
    },
    {
        path: 'contact' , component: Contactus
        
    }
 ];
