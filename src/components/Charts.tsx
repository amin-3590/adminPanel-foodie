'use client'

import { useEffect } from "react";
import * as am5 from "@amcharts/amcharts5";
import * as am5xy from "@amcharts/amcharts5/xy";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";

interface ChartsType {
    month: string;
    value: number;
}

export default function Charts({ chart }: { chart: ChartsType }) {

    useEffect(() => {
        const root = am5.Root.new("chartdiv");


        // Set themes
        // https://www.amcharts.com/docs/v5/concepts/themes/
        root.setThemes([
            am5themes_Animated.new(root)
        ]);


        // Create chart
        // https://www.amcharts.com/docs/v5/charts/xy-chart/
        const chart = root.container.children.push(am5xy.XYChart.new(root, {
            panX: true,
            panY: true,
            wheelX: "panX",
            wheelY: "zoomX",
            pinchZoomX: true
        }));

        // Add cursor
        // https://www.amcharts.com/docs/v5/charts/xy-chart/cursor/
        const cursor = chart.set("cursor", am5xy.XYCursor.new(root, {}));
        cursor.lineY.set("visible", false);


        // Create axes
        // https://www.amcharts.com/docs/v5/charts/xy-chart/axes/
        const xRenderer = am5xy.AxisRendererX.new(root, { minGridDistance: 30 });
        xRenderer.labels.template.setAll({
            rotation: -90,
            centerY: am5.p50,
            centerX: am5.p100,
            paddingRight: 15,
            direction: "rtl",
            fontFamily: "Vazir"
        });
        const yRenderer = am5xy.AxisRendererY.new(root, {});
        yRenderer.labels.template.setAll({
            direction: "rtl",
            fontFamily: "Vazir"
        });

        const xtooltipRtl = am5.Tooltip.new(root, {})
        xtooltipRtl.label.setAll({
            direction: "rtl",
            fontFamily: "Vazir"
        })

        const xAxis = chart.xAxes.push(am5xy.CategoryAxis.new(root, {
            maxDeviation: 0.3,
            categoryField: "month",
            renderer: xRenderer,
            tooltip: xtooltipRtl,
        }));

        const yAxis = chart.yAxes.push(am5xy.ValueAxis.new(root, {
            maxDeviation: 0.3,
            renderer: yRenderer
        }));

        const tooltipRtl = am5.Tooltip.new(root, {
            labelText: "{valueY}"
        })
        tooltipRtl.label.setAll({
            direction: "rtl",
            fontFamily: "Vazir"
        })
        // Create series
        // https://www.amcharts.com/docs/v5/charts/xy-chart/series/
        const series = chart.series.push(am5xy.ColumnSeries.new(root, {
            name: "Series 1",
            xAxis: xAxis,
            yAxis: yAxis,
            valueYField: "value",
            sequencedInterpolation: true,
            categoryXField: "month",
            tooltip: tooltipRtl
        }));

        series.columns.template.setAll({ cornerRadiusTL: 5, cornerRadiusTR: 5 });
        series.columns.template.adapters.add("fill", function (fill, target) {
            return chart.get("colors").getIndex(series.columns.indexOf(target));
        });

        series.columns.template.adapters.add("stroke", function (stroke, target) {
            return chart.get("colors").getIndex(series.columns.indexOf(target));
        });


        // Set data
        // const data = chart;

        const data = [{
            month: "فروردین",
            value: 2025
        }, {
            month: "اردیبهشت",
            value: 1882
        }, {
            month: "خرداد",
            value: 1809
        }, {
            month: "تیر",
            value: 1722
        }, {
            month: "مرداد",
            value: 1522
        }, {
            month: "شهریور",
            value: 1414
        }, {
            month: "مهر",
            value: 1120
        }, {
            month: "آبان",
            value: 998
        }, {
            month: "آذر",
            value: 875
        }, {
            month: "دی",
            value: 789
        }, {
            month: "بهمن",
            value: 658
        }, {
            month: "اسنفد",
            value: 598
        }];

        xAxis.data.setAll(data);
        series.data.setAll(data);


        // Make stuff animate on load
        // https://www.amcharts.com/docs/v5/concepts/animations/
        series.appear(1000);
        chart.appear(1000, 100);

        // 🟢 خیلی مهم: موقع unmount شدن Root رو پاک کنیم
        return () => {
            root.dispose();
        }

    }, [])

    return (
        <div id="chartdiv"></div>
    );
}