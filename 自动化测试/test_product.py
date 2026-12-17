import os
from pathlib import Path
import json
import pytest
import requests

BASE = 'http://localhost:8080/mall-admin'
EVIDENCE = Path(__file__).resolve().parents[1] / '执行记录'
snapshot = json.loads((EVIDENCE / 'SQL结果.json').read_text(encoding='utf8'))


@pytest.fixture(scope='module')
def client():
    with requests.Session() as session:
        session.trust_env = False
        credentials = {'username': 'admin', 'password': os.environ['MALL_PASSWORD']}
        response = session.post(BASE + '/admin/login', json=credentials, timeout=10)
        response.raise_for_status()
        token = response.json()['data']
        session.headers['Authorization'] = token['tokenHead'] + token['token']
        yield session


@pytest.mark.parametrize('keyword', ['', '国家宝藏', 'QAxyz123', '%', '_'])
def test_literal_search(client, keyword):
    expected = [row[0] for row in snapshot if keyword in row[1]]
    response = client.get(BASE + '/product/list', params={'keyword': keyword, 'pageSize': 50}, timeout=10)
    assert response.status_code == 200
    result = response.json()
    assert result['code'] == 200
    assert result['data']['total'] == len(expected)
    assert [item['id'] for item in result['data']['list']] == expected


def test_pagination(client):
    ids = []
    for page in (1, 2, 3):
        response = client.get(BASE + '/product/list', params={'pageNum': page, 'pageSize': 10}, timeout=10)
        response.raise_for_status()
        data = response.json()['data']
        ids.extend(item['id'] for item in data['list'])
    assert ids == [row[0] for row in snapshot]
