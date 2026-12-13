const employees = [
      { id: 1, name: '織田信長', age: 30, department: 'Boss', salary: 150000, speciallization:'鉄砲' },
      { id: 2, name: '木下藤吉郎', age: 28, department: 'IT', salary: 45000, speciallization:'足軽' },
      { id: 3, name: '村井貞勝', age: 35, department: 'HR', salary: 60000, speciallization:'足軽' },      
      { id: 4, name: '柴田権六', age: 30, department: 'IT', salary: 50000, speciallization:'足軽' },
      { id: 5, name: '前田犬千代', age: 28, department: 'IT', salary: 45000, speciallization:'騎馬' },
      { id: 6, name: '佐久間信盛', age: 35, department: 'IT', salary: 60000, speciallization:'鉄砲' },  
      { id: 7, name: '丹羽長秀', age: 35, department: 'IT', salary: 60000, speciallization:'足軽' },
      { id: 8, name: '林通勝', age: 55, department: 'HR', salary: 90000, speciallization:'足軽' },
      { id: 9, name: '林美作', age: 45, department: 'IT', salary: 30000, speciallization:'騎馬' },
      { id: 10, name: '河尻秀隆', age: 25, department: 'HR', salary: 40000, speciallization:'足軽' },
      { id: 11, name: '織田長益', age: 15, department: 'IT', salary: 20000, speciallization:'鉄砲' },
      { id: 12, name: '明智光秀', age: 39, department: 'HR', salary: 30000, speciallization:'騎馬' },

      //... ここにさらに従業員の記録を追加できます
    ];

// すべての従業員を表示する関数
function displayEmployees(){

    const totalEmployees = employees
        .map(employees => `<p>${employees.id}:${employees.name}- ${employees.age} - ${employees.department} - ${employees.salary}</p>`)
        .join('');

    document.getElementById('employeesDetails').innerHTML = totalEmployees;

}

// 従業員の合計金額を計算します。
function calculateTotalSalaries(){
    const totalSalaries = employees.reduce((acc, employee) => acc + employee.salary, 0);
    alert(`給料の合計は: ${totalSalaries}ドルです`);    
}

//  
function displayHREmployees(){
    const hrEmployees = employees.filter(employee => employee.department === 'HR');
    const hrEmployeesDisplay = hrEmployees.map((employee) => `<p>${employee.id}: ${employee.name} - ${employee.department} - ${employee.salary}</p>`).join('');
    document.getElementById('employeesDetails').innerHTML = hrEmployeesDisplay;

}

// IDに基づいて従業員の詳細を表示します。
function findEmployeeById(employeeId){
    const foundEmployee = employees.find(employee => employee.id === employeeId);
    if (foundEmployee){
    document.getElementById('employeesDetails').innerHTML = `<p>${foundEmployee.id}: ${foundEmployee.name}: ${foundEmployee.name} - ${foundEmployee.department} - ${foundEmployee.salary}</p>`;

    }else{
        document.getElementById('employeesDetails').innerHTML = `との、そのような者はおりませぬ。`;

    }

}

//　騎馬の武将を探します。
function findSpeciallizationById(){
    const spEmployee = employees.filter(employee => employee.speciallization === '騎馬');
    const spEmployeeDisplay = spEmployee.map((employee) => `<p>${employee.id}: ${employee.name} - ${employee.department} - ${employee.salary} - ${employee.speciallization} </p>`).join('');
    document.getElementById('employeesDetails').innerHTML = spEmployeeDisplay;
}
