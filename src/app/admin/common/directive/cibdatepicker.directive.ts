import { Input, Output, EventEmitter, ViewChild, ElementRef, Directive } from '@angular/core';
import * as moment from 'moment';
//import { $ } from 'protractor';
declare var jQuery: any;
declare var $: any;
@Directive({
    selector: '[cibDatepicker]'
})

export class CibDatePicker {
    @Input() value = '';
    @Input() isMinDate: boolean = false;
    @Input() isMaxDate: boolean = false;
    @Input() minimumDate: string = "";
    @Output() dateChange = new EventEmitter();
    @Input() dateFormat: string = "";
    @Input() maximumDate: string = "";

    constructor(public el: ElementRef) { }
    ngOnInit() {

        let xx = this.el.nativeElement;
        let minDate = "";
        let maxDate = "";
        if (this.isMinDate) {
            minDate = this.minimumDate === "" ? '' : this.minimumDate;
        } else {
            minDate = moment().subtract(1, 'days').toString();
        }
        if (this.isMaxDate) {
            maxDate= this.maximumDate === "" ? '' : this.maximumDate;
        }
        jQuery(this.el.nativeElement).datepicker({
            format: this.dateFormat === "" ? "dd-mm-yyyy" : this.dateFormat,
            autoclose: true,
            todayHighlight: true,
            startDate: minDate,
            endDate: maxDate,
            orientation: "bottom left",
            //    // uiLibrary: 'bootstrap4',
            //    startDate: () => {
            //         if(this.isMinDate){
            //             return this.minimumDate === "" ? 'Infinity' : this.minimumDate;
            //         }else{
            //             return moment().subtract(1, 'days');
            //         }
            //     },
            //     endDate: () => {
            //         if(this.isMaxDate){
            //             return this.maximumDate === "" ? 'Infinity' : this.maximumDate;
            //         }
            //     }
            // ,

            // select: (e, type) =>{
            //     this.value = e.currentTarget.value;
            //     jQuery(xx).val(e.currentTarget.value);
            //     this.dateChange.next(e.currentTarget.value);

            // }

        }).on('changeDate',(e)  => {
            this.value = e.currentTarget.value;
            this.dateChange.next(e.currentTarget.value);
           // jQuery(xx).val(this.value);
        }).on('click',(e)  => {
          $('.datepicker').css('top', e.pageY + 20);
      })

        //     if (this.onlyDatePicker === true) {
        //         jQuery(this.el.nativeElement).datepicker({
        //             controlType: 'select',
        //             oneLine: true,
        //             changeMonth: true,
        //             changeYear: true,
        //             minDate: this.minimumDate === false ? '' : new Date(),
        //             dateFormat: this.dateFormat === "" ? "dd-M-yy" : this.dateFormat,
        //             onSelect: (value) => {
        //                 this.value = value;
        //                 this.dateChange.next(value);
        //             }
        //         })
        //             .datepicker('setDate', this.value);
        //     }
        //     else {
        //         jQuery(this.el.nativeElement).datetimepicker({
        //             controlType: 'select',
        //             oneLine: true,
        //             timeFormat: 'hh:mm tt',
        //             minDate: this.minimumDate === false ? '' : new Date(),
        //             onSelect: (value) => {
        //                 this.value = value;
        //                 this.dateChange.next(value);
        //             }
        //         })
        //             .datepicker('setDate', this.value);
        //     }
        // }
    }
}
