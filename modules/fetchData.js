async function fetchData(url) {
  const result = { data: [], isLoading: true, error: null };

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Ошибка загрузки: ${response.status}`);
    const data = await response.json();
    result.data = data;
    result.isLoading = false;
  } catch (err) {
    result.error = err.message;
    result.isLoading = false;
  }

  return result;
}

module.exports = { fetchData };
