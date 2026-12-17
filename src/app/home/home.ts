import { ChangeDetectionStrategy, Component, signal, viewChild } from '@angular/core';
import { IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { DATA } from './data';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent],
})
export class Home {
  protected readonly data = signal(DATA);
  private readonly grid1 = viewChild.required<IgxGridComponent>('grid1');

  protected doBeginAddRow(): void {
    // インデックス 0 の行の下に追加用の行を表示する (最新版では IgxGridRow に beginAddRow() がない)
    this.grid1().beginAddRowByIndex(1);
  }
}
