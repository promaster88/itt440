import matplotlib.pyplot as plt

# 1. The Data (From your final results)
scenarios = ['Scalability\n(30 Users)', 'Stress\n(150 Users)', 'Spike\n(0-150 Surge)']
times = [1.55, 11.85, 6.01]  # Your p95 results
colors = ['#4CAF50', '#F44336', '#FF9800']  # Green, Red, Orange

# 2. Create the Bar Chart
plt.figure(figsize=(10, 6))
bars = plt.bar(scenarios, times, color=colors)

# 3. Add Title and Labels
plt.title('Sooka.my Performance Analysis: p95 Response Time', fontsize=16, fontweight='bold')
plt.ylabel('Response Time (seconds)', fontsize=12)
plt.xlabel('Test Scenario', fontsize=12)

# 4. Add the exact numbers on top of the bars
for bar in bars:
    yval = bar.get_height()
    plt.text(bar.get_x() + bar.get_width()/2, yval + 0.2, f'{yval} s', 
             ha='center', va='bottom', fontsize=12, fontweight='bold')

# 5. Add a grid lines
plt.grid(axis='y', linestyle='--', alpha=0.7)

# 6. Save the image
plt.savefig('chart_data_visualization.png')
print("Success! Chart saved as chart_data_visualization.png")