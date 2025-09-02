window.addEventListener('load', () => {
  (function () {
    buildChart('#hs-multiple-bar-charts', (mode) => ({
      chart: {
        type: 'bar',
        height: 300,
        toolbar: {
          show: false
        },
        zoom: {
          enabled: false
        }
      },
      series: [
        {
          name: 'Amount Borrowed',
          data: [23000, 44000, 50000, 57000, 0, 61000, 0, 63000, 60000, 66000, 0, 78000]
        }, {
          name: 'Amount Paid',
          data: [21400, 44000, 49999, 50000, 0, 60000, 0, 62000, 50000, 16000, 0, 24000]
        }
      ],
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '24px',
          borderRadius: 0
        }
      },
      legend: {
        show: true
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        show: true,
        width: 8,
        colors: ['transparent']
      },
      xaxis: {
        categories: [
          'January',
          'February',
          'March',
          'April',
          'May',
          'June',
          'July',
          'August',
          'September',
          'October',
          'November',
          'December'
        ],
        axisBorder: {
          show: false
        },
        axisTicks: {
          show: false
        },
        crosshairs: {
          show: false
        },
        labels: {
          style: {
            colors: '#555',
            fontSize: '14px',
            fontFamily: 'Inter',
            fontWeight: 900
          },
          offsetX: -2,
          formatter: (title) => title.slice(0, 3)
        }
      },
      yaxis: {
        labels: {
          align: 'left',
          minWidth: 0,
          maxWidth: 140,
          style: {
            colors: '#555',
            fontSize: '14px',
            fontFamily: 'Inter, ui-sans-serif',
            fontWeight: 900
          },
          formatter: (value) => value >= 1000 ? `${value / 1000}k` : value
        }
      },
      states: {
        hover: {
          filter: {
            type: 'darken',
            value: 0.9
          }
        }
      },
      tooltip: {
        y: {
          formatter: (value) => `$${value >= 1000 ? `${value / 1000}k` : value}`
        },
        custom: function (props) {
          const { categories } = props.ctx.opts.xaxis;
          const { dataPointIndex } = props;
          const title = categories[dataPointIndex];
          const newTitle = `${title}`;

          return buildTooltip(props, {
            title: newTitle,
            mode,
            hasTextLabel: true,
            wrapperExtClasses: 'min-w-28',
            labelDivider: ':',
            labelExtClasses: 'ms-2'
          });
        }
      },
      responsive: [{
        breakpoint: 568,
        options: {
          chart: {
            height: 300
          },
          plotOptions: {
            bar: {
              columnWidth: '14px'
            }
          },
          stroke: {
            width: 8
          },
          labels: {
            style: {
              colors: '#9ca3af',
              fontSize: '12px',
              fontFamily: 'Inter, ui-sans-serif',
              fontWeight: 400
            },
            offsetX: -2,
            formatter: (title) => title.slice(0, 3)
          },
          yaxis: {
            labels: {
              align: 'left',
              minWidth: 0,
              maxWidth: 140,
              style: {
                colors: '#9ca3af',
                fontSize: '11px',
                fontFamily: 'Inter, ui-sans-serif',
                fontWeight: 400
              },
              formatter: (value) => value >= 1000 ? `${value / 1000}k` : value
            }
          },
        },
      }]
    }), {
      colors: ['#000000', '#2563eb'],
      grid: {
        borderColor: '#e5e7eb'
      }
    }, {
      colors: ['#6b7280', '#2563eb'],
      grid: {
        borderColor: '#374151'
      }
    });
  })();
});