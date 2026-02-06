import { NgModule, ModuleWithProviders } from '@angular/core';
import { CommonModule }from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { CustomInterceptor } from '../Interceptors/http.interceptor';
import { HttpService } from './services/http.service';
import { CommonTabComponent } from '../admin/common/tab/tab.component';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { CibDatePicker } from '../admin/common/directive/cibdatepicker.directive';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgOptionHighlightModule } from '@ng-select/ng-option-highlight';

export const sharedModules: any = [
    RouterModule,
    FormsModule,
    NgSelectModule,
    NgOptionHighlightModule,
    ReactiveFormsModule,
    CommonModule,
    TranslateModule

];

export const sharedComponents: any = [
    CommonTabComponent

];

export const sharedDirectives: any = [
    CibDatePicker
];

export const sharedPipes: any = [

];

export const sharedServices: any = [
    HttpService
];

@NgModule({
    imports: [
    ...sharedModules
    ],
    declarations: [
        ...sharedDirectives,
        ...sharedPipes,
        ...sharedComponents
    ],
    exports: [...sharedPipes, ...sharedDirectives, ...sharedModules, ...sharedComponents]
})
export class SharedModule {
    static forRoot(): ModuleWithProviders {
        return {
            ngModule: SharedModule,
            providers: [...sharedServices,
                {provide: HTTP_INTERCEPTORS,useClass: CustomInterceptor,multi: true}
            ]

        };
    }
}

