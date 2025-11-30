const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const voter_id = document.getElementById('voter-id').value.trim();
  const password = document.getElementById('password').value;

  // Kiểm tra rỗng
  if (!voter_id || !password) {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  try {
    const response = await fetch(
      `http://127.0.0.1:8000/login?voter_id=${encodeURIComponent(voter_id)}&password=${encodeURIComponent(password)}`,
      {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          // Không cần gửi Authorization ở đây nữa vì login không yêu cầu token
        },
        credentials: 'omit'
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || 'Sai thông tin đăng nhập');
    }

    const data = await response.json();

    // Lưu token vào localStorage
    if (data.role === 'admin') {
    localStorage.setItem('jwtTokenAdmin', data.token);
    localStorage.setItem('userRole', 'admin');
    localStorage.setItem('voter_id', voter_id);

    // ĐÍNH TOKEN VÀO QUERY STRING CHO EXPRESS
    window.location.replace(
      `http://localhost:8080/admin.html?Authorization=Bearer ${encodeURIComponent(data.token)}`
    );
  } 
  else if (data.role === 'user') {
    localStorage.setItem('jwtTokenVoter', data.token);
    localStorage.setItem('userRole', 'user');
    localStorage.setItem('voter_id', voter_id);

    window.location.replace(
      `http://localhost:8080/index.html?Authorization=Bearer ${encodeURIComponent(data.token)}`
    );
  } 
  else {
    alert('Role không hợp lệ!');
  }


  } catch (error) {
    console.error('Login failed:', error);
    alert('Đăng nhập thất bại: ' + error.message);
  }
});