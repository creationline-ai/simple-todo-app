import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Plus, 
  Trash2, 
  Edit2, 
  Check, 
  X, 
  Filter,
  CheckCircle2,
  Circle,
  Calendar
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
}

type FilterType = 'all' | 'active' | 'completed';

function App() {
  const { t, i18n } = useTranslation();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [editingDescription, setEditingDescription] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    const sampleTodos: Todo[] = [
      {
        id: '1',
        title: '買い物リストを作る',
        description: '野菜、肉、パンなどの必要な食材をリストアップして、効率的に買い物をする',
        completed: false,
        createdAt: new Date(2025, 0, 15, 10, 0),
      },
      {
        id: '2',
        title: '会議の資料を準備する',
        description: 'プレゼンテーション資料の作成と配布資料の印刷を行う',
        completed: true,
        createdAt: new Date(2025, 0, 15, 9, 30),
      },
      {
        id: '3',
        title: 'ジムに行く',
        description: '週3回の筋トレルーティンを継続し、健康的な生活習慣を維持する',
        completed: false,
        createdAt: new Date(2025, 0, 15, 11, 15),
      },
    ];
    setTodos(sampleTodos);
  }, []);

  const addTodo = () => {
    if (newTodo.trim() === '') return;

    const todo: Todo = {
      id: Date.now().toString(),
      title: newTodo.trim(),
      description: newDescription.trim(),
      completed: false,
      createdAt: new Date(),
    };

    setTodos([todo, ...todos]);
    setNewTodo('');
    setNewDescription('');
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const startEditing = (id: string, title: string) => {
    const todo = todos.find(t => t.id === id);
    setEditingId(id);
    setEditingText(title);
    setEditingDescription(todo?.description || '');
  };

  const saveEdit = () => {
    if (editingText.trim() === '') return;

    setTodos(todos.map(todo =>
      todo.id === editingId ? { 
        ...todo, 
        title: editingText.trim(),
        description: editingDescription.trim()
      } : todo
    ));
    setEditingId(null);
    setEditingText('');
    setEditingDescription('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
    setEditingDescription('');
  };

  const handleKeyPress = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter') {
      action();
    }
  };

  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  });

  const activeTodosCount = todos.filter(todo => !todo.completed).length;
  const completedTodosCount = todos.filter(todo => todo.completed).length;

  const formatDate = (date: Date) => {
    const mapLangToLocale: Record<string, string> = {
      ja: 'ja-JP',
      en: 'en-US',
      'zh-TW': 'zh-TW',
    };
    const locale = mapLangToLocale[i18n.language] ?? 'ja-JP';
    return new Intl.DateTimeFormat(locale, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* ヘッダー */}
        <div className="text-center mb-8">
          <div className="flex justify-end mb-2">
            <Select value={i18n.language} onValueChange={(lng) => i18n.changeLanguage(lng)}>
              <SelectTrigger className="w-40 ml-auto">
                <SelectValue placeholder={t('header.lang.label')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ja">日本語</SelectItem>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="zh-TW">繁體中文</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4">
            <CheckCircle2 className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            {t('app.title')}
          </h1>
          <p className="text-gray-600 text-lg">{t('app.subtitle')}</p>
        </div>

        {/* 統計表示 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-gray-700">{todos.length}</div>
              <div className="text-sm text-gray-500">{t('stats.total')}</div>
            </CardContent>
          </Card>
          <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{activeTodosCount}</div>
              <div className="text-sm text-gray-500">{t('stats.active')}</div>
            </CardContent>
          </Card>
          <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{completedTodosCount}</div>
              <div className="text-sm text-gray-500">{t('stats.completed')}</div>
            </CardContent>
          </Card>
        </div>

        {/* 新規タスク追加 */}
        <Card className="mb-8 bg-white/70 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="space-y-3">
              <div className="flex gap-3">
                <Input
                  placeholder={t('input.newTask.placeholder')}
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  onKeyPress={(e) => handleKeyPress(e, addTodo)}
                  className="flex-1 border-gray-200 focus:border-blue-500 transition-colors"
                />
                <Button 
                  onClick={addTodo}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  {t('buttons.add')}
                </Button>
              </div>
              <Input
                placeholder={t('input.newDesc.placeholder')}
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                onKeyPress={(e) => handleKeyPress(e, addTodo)}
                className="border-gray-200 focus:border-blue-500 transition-colors"
              />
            </div>
          </CardContent>
        </Card>

        {/* フィルター */}
        <div className="flex justify-center gap-2 mb-6">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
            className="min-w-20"
          >
            <Filter className="h-4 w-4 mr-2" />
            {t('filters.all')}
          </Button>
          <Button
            variant={filter === 'active' ? 'default' : 'outline'}
            onClick={() => setFilter('active')}
            className="min-w-20"
          >
            <Circle className="h-4 w-4 mr-2" />
            {t('filters.active')}
          </Button>
          <Button
            variant={filter === 'completed' ? 'default' : 'outline'}
            onClick={() => setFilter('completed')}
            className="min-w-20"
          >
            <CheckCircle2 className="h-4 w-4 mr-2" />
            {t('filters.completed')}
          </Button>
        </div>

        {/* タスクリスト */}
        <div className="space-y-3">
          {filteredTodos.length === 0 ? (
            <Card className="bg-white/50 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <div className="text-gray-400 mb-4">
                  <CheckCircle2 className="h-16 w-16 mx-auto" />
                </div>
                <p className="text-gray-500 text-lg">
                  {filter === 'active' ? t('empty.active') :
                   filter === 'completed' ? t('empty.completed') :
                   t('empty.none')}
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredTodos.map((todo) => (
              <Card 
                key={todo.id} 
                className={cn(
                  "bg-white/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-200",
                  todo.completed && "bg-green-50/70"
                )}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    {/* チェックボックス */}
                    <Checkbox
                      checked={todo.completed}
                      onCheckedChange={() => toggleTodo(todo.id)}
                      className={cn(
                        "h-5 w-5 transition-all",
                        todo.completed && "data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
                      )}
                    />

                    {/* タスク内容 */}
                    <div className="flex-1">
                      {editingId === todo.id ? (
                        <div className="space-y-3">
                          <div className="flex gap-2">
                            <Input
                              value={editingText}
                              onChange={(e) => setEditingText(e.target.value)}
                              onKeyPress={(e) => handleKeyPress(e, saveEdit)}
                              className="flex-1"
                              autoFocus
                              placeholder={t('edit.title.placeholder')}
                            />
                            <Button
                              size="sm"
                              onClick={saveEdit}
                              className="bg-green-500 hover:bg-green-600"
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={cancelEdit}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                          <Input
                            value={editingDescription}
                            onChange={(e) => setEditingDescription(e.target.value)}
                            onKeyPress={(e) => handleKeyPress(e, saveEdit)}
                            placeholder={t('edit.desc.placeholder')}
                            className="text-sm"
                          />
                        </div>
                      ) : (
                        <div>
                          <p className={cn(
                            "text-lg transition-all",
                            todo.completed 
                              ? "line-through text-gray-500" 
                              : "text-gray-800"
                          )}>
                            {todo.title}
                          </p>
                          {todo.description && (
                            <p className={cn(
                              "text-sm mt-2 transition-all",
                              todo.completed 
                                ? "line-through text-gray-400" 
                                : "text-gray-600"
                            )}>
                              {todo.description}
                            </p>
                          )}
                          <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center text-sm text-gray-500">
                              <Calendar className="h-4 w-4 mr-1" />
                              {formatDate(todo.createdAt)}
                            </div>
                            <Badge 
                              variant={todo.completed ? "default" : "secondary"}
                              className={cn(
                                "text-xs",
                                todo.completed 
                                  ? "bg-green-500 hover:bg-green-600" 
                                  : "bg-blue-500 hover:bg-blue-600 text-white"
                              )}
                            >
                              {todo.completed ? t('badge.completed') : t('badge.active')}
                            </Badge>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* アクションボタン */}
                    {editingId !== todo.id && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => startEditing(todo.id, todo.title)}
                          className="hover:bg-blue-50"
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => deleteTodo(todo.id)}
                          className="hover:bg-red-50 hover:text-red-600 hover:border-red-200"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* フッター */}
        {todos.length > 0 && (
          <div className="text-center mt-8 text-gray-500">
            <p>{t('footer.message')}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
