import {AfterViewInit, Component, NgZone, OnDestroy, Input, OnInit} from '@angular/core';
import {DashboardService} from "./../../../shared/services/dashboard/dashboard.service";
// import {DashboardService} from "/../shared/services/dashboard/dashboard.service";
import * as am5 from "@amcharts/amcharts5";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";
import * as am5percent from "@amcharts/amcharts5/percent";

@Component({
  selector: 'app-grafico-quantidades',
  templateUrl: './grafico-quantidades.component.html',
  styleUrls: ['./grafico-quantidades.component.scss']
})
export class GraficoQuantidadesComponent implements AfterViewInit, OnDestroy, OnInit {
  @Input() public data: any[] = [];

  private root!: am5.Root;

  constructor(private zone: NgZone, private dashboardService: DashboardService) { }

  ngAfterViewInit() {
  }

  ngOnInit(){
    this.getGraficoQuantidade();
  }

  dataGraficoQuantidade: any;

  getGraficoQuantidade() {
    this.dashboardService.getGraficoQuantidades().subscribe((data: any) => {
      if (data != null && data.length > 0) {
        this.dataGraficoQuantidade = data;
        this.graficoQuantidade(this.dataGraficoQuantidade)
      }
    })
  }

  graficoQuantidade(dataGrafico:any) {
    this.zone.runOutsideAngular(() => {
      this.root = am5.Root.new("qtdMaquinas");

      // Adiciona tema animado
      this.root.setThemes([
        am5themes_Animated.new(this.root)
      ]);

      let container = this.root.container.children.push(
        am5.Container.new(this.root, {
          width: am5.p100,
          height: am5.p100,
          layout: this.root.horizontalLayout
        })
      );

      let chart = container.children.push(
        am5percent.PieChart.new(this.root, {
          tooltip: am5.Tooltip.new(this.root, {})
        })
      );

      let legend = chart.children.push(am5.Legend.new(this.root, {}));
      legend.data.setAll(chart.series.values);

      // Create series
// https://www.amcharts.com/docs/v5/charts/percent-charts/pie-chart/#Series
      let series = chart.series.push(
        am5percent.PieSeries.new(this.root, {
          valueField: "value",
          categoryField: "categoria",
          alignLabels: false
        })
      );

      series.labels.template.setAll({
        textType: "circular",
        radius: 4,
        text: "{categoria}: {value}"
      });
      series.ticks.template.set("visible", false);
      series.slices.template.set("toggleKey", "none");

// add events
      series.slices.template.events.on("click", function(e) {
        selectSlice(e.target);
      });

// Create sub chart
// https://www.amcharts.com/docs/v5/charts/percent-charts/pie-chart/
      let subChart = container.children.push(
        am5percent.PieChart.new(this.root, {
          radius: am5.percent(50),
          tooltip: am5.Tooltip.new(this.root, {})
        })
      );

// Create sub series
// https://www.amcharts.com/docs/v5/charts/percent-charts/pie-chart/#Series
      let subSeries = subChart.series.push(
        am5percent.PieSeries.new(this.root, {
          valueField: "value",
          categoryField: "status",
        })
      );
      subSeries.data.setAll([
        { status: "Em Uso", value: 0 },
        { status: "Em Estoque", value: 0 },
        { status: "Inutilizável", value: 0 },
        { status: "Em Manutenção", value: 0 }
      ]);

      subSeries.slices.template.set("toggleKey", "none");
      subSeries.labels.template.setAll({
        text: "{status}: {value}"
      })

      let selectedSlice:any;

      series.on("startAngle", function() {
        updateLines();
      });

      container.events.on("boundschanged", ()=> {
        this.root.events.once("frameended", () => {
          updateLines();
        })
      });

      function updateLines() {
        if (selectedSlice) {
          let startAngle = selectedSlice.get("startAngle");
          let arc = selectedSlice.get("arc");
          let radius = selectedSlice.get("radius");

          let x00 = radius * am5.math.cos(startAngle);
          let y00 = radius * am5.math.sin(startAngle);

          let x10 = radius * am5.math.cos(startAngle + arc);
          let y10 = radius * am5.math.sin(startAngle + arc);

          let subRadius = subSeries.slices.getIndex(0)?.get("radius") ?? 0;
          let x01 = 0;
          let y01 = -subRadius;

          let x11 = 0;
          let y11 = subRadius;

          let point00 = series.toGlobal({ x: x00, y: y00 });
          let point10 = series.toGlobal({ x: x10, y: y10 });

          let point01 = subSeries.toGlobal({ x: x01, y: y01 });
          let point11 = subSeries.toGlobal({ x: x11, y: y11 });

          line0.set("points", [point00, point01]);
          line1.set("points", [point10, point11]);
        }
      }

// lines
      let line0 = container.children.push(
        am5.Line.new(this.root, {
          position: "absolute",
          stroke: this.root.interfaceColors.get("text"),
          strokeDasharray: [2, 2]
        })
      );
      let line1 = container.children.push(
        am5.Line.new(this.root, {
          position: "absolute",
          stroke: this.root.interfaceColors.get("text"),
          strokeDasharray: [2, 2]
        })
      );

// Set data
// https://www.amcharts.com/docs/v5/charts/percent-charts/pie-chart/#Setting_data
      series.data.setAll(dataGrafico);

      function selectSlice(slice:any) {
        selectedSlice = slice;
        let dataItem = slice.dataItem;
        let dataContext = dataItem.dataContext;
        if (dataContext && Array.isArray(dataContext.subdata)) {
          if (dataContext) {
            let i = 0;
            subSeries.data.each(function (dataObject) {
              let dataObj = dataContext.subdata[i];
              if (dataObj) {
                if (!subSeries.dataItems[i].get("visible")) {
                  subSeries.dataItems[i].show();
                }
                subSeries.data.setIndex(i, dataObj);
              } else {
                subSeries.dataItems[i].hide();
              }

              i++;
            });
          }
        }
        if (series.dataItems.length > 0) {
          let middleAngle = slice.get("startAngle") + slice.get("arc") / 2;
          let firstAngle = series.dataItems[0].get("slice")?.get("startAngle")!;


          series.animate({
            key: "startAngle",
            to: firstAngle - middleAngle,
            duration: 1000,
            easing: am5.ease.out(am5.ease.cubic)
          });
          series.animate({
            key: "endAngle",
            to: firstAngle - middleAngle + 360,
            duration: 1000,
            easing: am5.ease.out(am5.ease.cubic)
          });
        }else {
          console.error("Erro: series.dataItems está vazio")
        }
      }

      container.appear(1000, 10);

      series.events.on("datavalidated", function() {
        selectSlice(series.slices.getIndex(0));
      });



    });
  }

  ngOnDestroy() {
    if (this.root) {
      this.root.dispose();
    }
  }
}
