/**
 * Vision UI Dashboard - Main JavaScript
 * Solar Inverter Monitoring System
 */

(function() {
  'use strict';

  // Global configuration
  const config = {
    updateInterval: 3000, // Update data every 3 seconds
    chartColors: {
      primary: '#FD5D35',
      secondary: '#FF7A3A',
      tertiary: '#FF9B4A',
      success: '#A8E063',
      danger: '#F34A3C',
      info: '#667EEA'
    }
  };

  // Utility Functions
  const utils = {
    // Generate smooth random data
    generateSmoothValue: function(min, max, previousValue, maxChange = 5) {
      if (previousValue === undefined) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }
      const change = (Math.random() * maxChange * 2) - maxChange;
      let newValue = previousValue + change;
      newValue = Math.max(min, Math.min(max, newValue));
      return Math.round(newValue * 10) / 10;
    },

    // Format numbers with units
    formatPower: function(value) {
      if (value >= 1000) {
        return (value / 1000).toFixed(2) + ' MW';
      }
      return value.toFixed(2) + ' kW';
    },

    formatEnergy: function(value) {
      if (value >= 1000) {
        return (value / 1000).toFixed(2) + ' MWh';
      }
      return value.toFixed(2) + ' kWh';
    },

    // Get time labels
    getTimeLabels: function(count) {
      const labels = [];
      const now = new Date();
      for (let i = count - 1; i >= 0; i--) {
        const time = new Date(now - i * 60000);
        labels.push(time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
      }
      return labels;
    },

    // Get date labels for daily data
    getDateLabels: function(days) {
      const labels = [];
      const now = new Date();
      for (let i = days - 1; i >= 0; i--) {
        const date = new Date(now - i * 86400000);
        labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
      }
      return labels;
    }
  };

  // Data Management
  const dataManager = {
    stats: {
      currentPower: 487.5,
      peakPower: 650.0,
      totalEnergy: 1247.8,
      efficiency: 94.2,
      co2Saved: 1563.4
    },

    history: {
      power: [],
      voltage: [],
      current: [],
      energy: []
    },

    init: function() {
      // Initialize with 20 data points
      for (let i = 0; i < 20; i++) {
        this.history.power.push(utils.generateSmoothValue(400, 600));
        this.history.voltage.push(utils.generateSmoothValue(380, 420));
        this.history.current.push(utils.generateSmoothValue(10, 15));
        this.history.energy.push(utils.generateSmoothValue(50, 80));
      }
    },

    updateStats: function() {
      // Smoothly update stats
      this.stats.currentPower = utils.generateSmoothValue(400, 650, this.stats.currentPower, 10);
      this.stats.efficiency = utils.generateSmoothValue(90, 98, this.stats.efficiency, 0.5);
      
      // Peak power only increases
      if (this.stats.currentPower > this.stats.peakPower) {
        this.stats.peakPower = this.stats.currentPower;
      }
      
      // Total energy always increases
      this.stats.totalEnergy += (this.stats.currentPower / 1000) * (config.updateInterval / 3600000);
      this.stats.co2Saved = this.stats.totalEnergy * 0.7; // Rough conversion
    },

    updateHistory: function() {
      // Remove oldest and add new
      this.history.power.shift();
      this.history.power.push(this.stats.currentPower);
      
      this.history.voltage.shift();
      this.history.voltage.push(utils.generateSmoothValue(380, 420, this.history.voltage[this.history.voltage.length - 1], 2));
      
      this.history.current.shift();
      this.history.current.push(utils.generateSmoothValue(10, 15, this.history.current[this.history.current.length - 1], 0.5));
      
      this.history.energy.shift();
      this.history.energy.push(utils.generateSmoothValue(50, 80, this.history.energy[this.history.energy.length - 1], 3));
    }
  };

  // Chart Management
  const chartManager = {
    charts: {},

    init: function() {
      this.createPowerChart();
      this.createVoltageCurrentChart();
      this.createEnergyChart();
      this.createDistributionChart();
      this.createEfficiencyGauge();
    },

    createPowerChart: function() {
      const ctx = document.getElementById('powerChart');
      if (!ctx) return;

      this.charts.power = new ApexCharts(ctx, {
        series: [{
          name: 'Power Output',
          data: dataManager.history.power
        }],
        chart: {
          type: 'area',
          height: 300,
          background: 'transparent',
          toolbar: { show: false },
          animations: {
            enabled: true,
            easing: 'linear',
            dynamicAnimation: {
              speed: 1000
            }
          }
        },
        dataLabels: { enabled: false },
        stroke: {
          curve: 'smooth',
          width: 3
        },
        fill: {
          type: 'gradient',
          gradient: {
            shadeIntensity: 1,
            opacityFrom: 0.7,
            opacityTo: 0.2,
            stops: [0, 90, 100]
          }
        },
        colors: [config.chartColors.primary],
        xaxis: {
          categories: utils.getTimeLabels(20),
          labels: {
            style: { colors: '#ffffff80' }
          }
        },
        yaxis: {
          labels: {
            style: { colors: '#ffffff80' },
            formatter: function(val) {
              return val.toFixed(0) + ' kW';
            }
          }
        },
        grid: {
          borderColor: '#ffffff10',
          strokeDashArray: 5
        },
        tooltip: {
          theme: 'dark',
          y: {
            formatter: function(val) {
              return val.toFixed(2) + ' kW';
            }
          }
        }
      });

      this.charts.power.render();
    },

    createVoltageCurrentChart: function() {
      const ctx = document.getElementById('voltageCurrentChart');
      if (!ctx) return;

      this.charts.voltageCurrent = new ApexCharts(ctx, {
        series: [
          {
            name: 'Voltage',
            data: dataManager.history.voltage
          },
          {
            name: 'Current',
            data: dataManager.history.current
          }
        ],
        chart: {
          type: 'line',
          height: 300,
          background: 'transparent',
          toolbar: { show: false }
        },
        dataLabels: { enabled: false },
        stroke: {
          curve: 'smooth',
          width: 3
        },
        colors: [config.chartColors.secondary, config.chartColors.info],
        xaxis: {
          categories: utils.getTimeLabels(20),
          labels: {
            style: { colors: '#ffffff80' }
          }
        },
        yaxis: [
          {
            title: {
              text: 'Voltage (V)',
              style: { color: '#ffffff80' }
            },
            labels: {
              style: { colors: '#ffffff80' }
            }
          },
          {
            opposite: true,
            title: {
              text: 'Current (A)',
              style: { color: '#ffffff80' }
            },
            labels: {
              style: { colors: '#ffffff80' }
            }
          }
        ],
        grid: {
          borderColor: '#ffffff10',
          strokeDashArray: 5
        },
        legend: {
          labels: { colors: '#ffffff' }
        },
        tooltip: {
          theme: 'dark'
        }
      });

      this.charts.voltageCurrent.render();
    },

    createEnergyChart: function() {
      const ctx = document.getElementById('energyChart');
      if (!ctx) return;

      const dailyData = [];
      for (let i = 0; i < 7; i++) {
        dailyData.push(utils.generateSmoothValue(100, 150));
      }

      this.charts.energy = new ApexCharts(ctx, {
        series: [{
          name: 'Energy Generated',
          data: dailyData
        }],
        chart: {
          type: 'bar',
          height: 300,
          background: 'transparent',
          toolbar: { show: false }
        },
        plotOptions: {
          bar: {
            borderRadius: 10,
            dataLabels: { position: 'top' }
          }
        },
        dataLabels: {
          enabled: true,
          formatter: function(val) {
            return val.toFixed(0) + ' kWh';
          },
          offsetY: -20,
          style: {
            fontSize: '12px',
            colors: ['#ffffff']
          }
        },
        colors: [config.chartColors.primary],
        xaxis: {
          categories: utils.getDateLabels(7),
          labels: {
            style: { colors: '#ffffff80' }
          }
        },
        yaxis: {
          labels: {
            style: { colors: '#ffffff80' },
            formatter: function(val) {
              return val.toFixed(0) + ' kWh';
            }
          }
        },
        grid: {
          borderColor: '#ffffff10',
          strokeDashArray: 5
        },
        tooltip: {
          theme: 'dark',
          y: {
            formatter: function(val) {
              return val.toFixed(2) + ' kWh';
            }
          }
        }
      });

      this.charts.energy.render();
    },

    createDistributionChart: function() {
      const ctx = document.getElementById('distributionChart');
      if (!ctx) return;

      this.charts.distribution = new ApexCharts(ctx, {
        series: [35, 25, 20, 15, 5],
        chart: {
          type: 'donut',
          height: 300,
          background: 'transparent'
        },
        labels: ['Grid Export', 'Home Consumption', 'Battery Storage', 'EV Charging', 'Other'],
        colors: [
          config.chartColors.primary,
          config.chartColors.secondary,
          config.chartColors.tertiary,
          config.chartColors.info,
          config.chartColors.success
        ],
        legend: {
          position: 'bottom',
          labels: { colors: '#ffffff' }
        },
        dataLabels: {
          enabled: true,
          style: {
            fontSize: '14px',
            fontWeight: 600
          }
        },
        tooltip: {
          theme: 'dark',
          y: {
            formatter: function(val) {
              return val + '%';
            }
          }
        },
        plotOptions: {
          pie: {
            donut: {
              size: '70%',
              labels: {
                show: true,
                total: {
                  show: true,
                  label: 'Total Usage',
                  color: '#ffffff',
                  formatter: function() {
                    return '100%';
                  }
                }
              }
            }
          }
        }
      });

      this.charts.distribution.render();
    },

    createEfficiencyGauge: function() {
      const ctx = document.getElementById('efficiencyGauge');
      if (!ctx) return;

      this.charts.efficiency = new ApexCharts(ctx, {
        series: [dataManager.stats.efficiency],
        chart: {
          type: 'radialBar',
          height: 300,
          background: 'transparent'
        },
        plotOptions: {
          radialBar: {
            startAngle: -135,
            endAngle: 135,
            hollow: {
              margin: 0,
              size: '70%',
              background: 'transparent'
            },
            track: {
              background: '#ffffff20',
              strokeWidth: '100%'
            },
            dataLabels: {
              name: {
                show: true,
                fontSize: '16px',
                color: '#ffffff80',
                offsetY: -10
              },
              value: {
                fontSize: '36px',
                color: '#ffffff',
                fontWeight: 700,
                offsetY: 10,
                formatter: function(val) {
                  return val.toFixed(1) + '%';
                }
              }
            }
          }
        },
        fill: {
          type: 'gradient',
          gradient: {
            shade: 'dark',
            type: 'horizontal',
            shadeIntensity: 0.5,
            gradientToColors: [config.chartColors.secondary],
            inverseColors: false,
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100]
          }
        },
        colors: [config.chartColors.primary],
        labels: ['System Efficiency']
      });

      this.charts.efficiency.render();
    },

    updateCharts: function() {
      // Update power chart
      if (this.charts.power) {
        this.charts.power.updateSeries([{
          data: dataManager.history.power
        }]);
      }

      // Update voltage/current chart
      if (this.charts.voltageCurrent) {
        this.charts.voltageCurrent.updateSeries([
          { data: dataManager.history.voltage },
          { data: dataManager.history.current }
        ]);
      }

      // Update efficiency gauge
      if (this.charts.efficiency) {
        this.charts.efficiency.updateSeries([dataManager.stats.efficiency]);
      }
    }
  };

  // UI Updates
  const uiManager = {
    updateStats: function() {
      // Update stat cards
      this.updateElement('currentPowerValue', utils.formatPower(dataManager.stats.currentPower));
      this.updateElement('peakPowerValue', utils.formatPower(dataManager.stats.peakPower));
      this.updateElement('totalEnergyValue', utils.formatEnergy(dataManager.stats.totalEnergy));
      this.updateElement('efficiencyValue', dataManager.stats.efficiency.toFixed(1) + '%');
      this.updateElement('co2SavedValue', dataManager.stats.co2Saved.toFixed(1) + ' kg');
    },

    updateElement: function(id, value) {
      const element = document.getElementById(id);
      if (element) {
        element.textContent = value;
      }
    },

    updateSystemStatus: function() {
      const statusElement = document.getElementById('systemStatus');
      if (statusElement) {
        const efficiency = dataManager.stats.efficiency;
        let status, badgeClass;
        
        if (efficiency >= 95) {
          status = 'Excellent';
          badgeClass = 'badge-success';
        } else if (efficiency >= 90) {
          status = 'Good';
          badgeClass = 'badge-info';
        } else if (efficiency >= 85) {
          status = 'Fair';
          badgeClass = 'badge-warning';
        } else {
          status = 'Poor';
          badgeClass = 'badge-danger';
        }
        
        statusElement.innerHTML = `<span class="badge ${badgeClass}">${status}</span>`;
      }
    }
  };

  // Main Application
  const app = {
    init: function() {
      console.log('🌞 Vision UI Dashboard Initializing...');
      
      // Initialize data
      dataManager.init();
      
      // Wait for DOM to be ready
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
          this.setup();
        });
      } else {
        this.setup();
      }
    },

    setup: function() {
      // Initialize charts
      setTimeout(() => {
        chartManager.init();
        this.startDataUpdates();
      }, 100);
      
      // Initial UI update
      uiManager.updateStats();
      uiManager.updateSystemStatus();
      
      // Setup event listeners
      this.setupEventListeners();
      
      console.log('✅ Vision UI Dashboard Ready!');
    },

    setupEventListeners: function() {
      // Sidebar toggle for mobile
      const sidebarToggle = document.getElementById('sidebarToggle');
      const sidebar = document.querySelector('.sidebar');
      
      if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function() {
          sidebar.classList.toggle('active');
        });
      }

      // Add active class to current nav item
      const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
      document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
          link.classList.add('active');
        }
      });
    },

    startDataUpdates: function() {
      setInterval(() => {
        dataManager.updateStats();
        dataManager.updateHistory();
        uiManager.updateStats();
        uiManager.updateSystemStatus();
        chartManager.updateCharts();
      }, config.updateInterval);
    }
  };

  // Initialize app
  app.init();

})();
