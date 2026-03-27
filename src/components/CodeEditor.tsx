import { useCallback, useState } from 'react';
import Editor from '@monaco-editor/react';
import { useApp } from '@/store';
import { 
  X, 
  Plus, 
  FileCode, 
  Settings,
  Download,
  Copy,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { editor, languages } from 'monaco-editor';

// Arduino keywords and functions
const arduinoKeywords = [
  'void', 'setup', 'loop', 'if', 'else', 'for', 'while', 'do', 'switch', 'case',
  'default', 'break', 'continue', 'return', 'true', 'false', 'null', 'HIGH', 'LOW',
  'INPUT', 'OUTPUT', 'INPUT_PULLUP', 'LED_BUILTIN', 'Serial', 'String', 'int',
  'long', 'float', 'double', 'char', 'byte', 'boolean', 'word', 'unsigned',
  'const', 'static', 'volatile', 'public', 'private', 'protected', 'class',
  'struct', 'enum', 'typedef', 'namespace', 'template', 'typename',
];

const arduinoFunctions = [
  'pinMode', 'digitalWrite', 'digitalRead', 'analogRead', 'analogWrite',
  'analogReference', 'analogReadResolution', 'analogWriteResolution',
  'tone', 'noTone', 'shiftOut', 'shiftIn', 'pulseIn', 'pulseInLong',
  'millis', 'micros', 'delay', 'delayMicroseconds', 'min', 'max', 'constrain',
  'map', 'pow', 'sqrt', 'sin', 'cos', 'tan', 'randomSeed', 'random',
  'lowByte', 'highByte', 'bitRead', 'bitWrite', 'bitSet', 'bitClear',
  'bit', 'attachInterrupt', 'detachInterrupt', 'interrupts', 'noInterrupts',
  'Serial.begin', 'Serial.end', 'Serial.available', 'Serial.read', 'Serial.peek',
  'Serial.flush', 'Serial.print', 'Serial.println', 'Serial.write',
  'Serial.availableForWrite', 'Serial.readBytes', 'Serial.readBytesUntil',
  'Serial.readString', 'Serial.readStringUntil', 'Serial.parseInt',
  'Serial.parseFloat', 'Serial.setTimeout', 'Serial.find', 'Serial.findUntil',
  'Serial.getTimeout', 'Serial', 'Serial1', 'Serial2', 'Serial3',
  'Wire.begin', 'Wire.requestFrom', 'Wire.beginTransmission', 'Wire.endTransmission',
  'Wire.write', 'Wire.available', 'Wire.read', 'Wire.setClock',
  'SPI.begin', 'SPI.end', 'SPI.setBitOrder', 'SPI.setClockDivider',
  'SPI.setDataMode', 'SPI.transfer', 'SPI.beginTransaction', 'SPI.endTransaction',
  'Servo.attach', 'Servo.detach', 'Servo.write', 'Servo.writeMicroseconds',
  'Servo.read', 'Servo.attached', 'Servo.readMicroseconds',
  'LiquidCrystal', 'lcd.begin', 'lcd.clear', 'lcd.home', 'lcd.setCursor',
  'lcd.write', 'lcd.print', 'lcd.cursor', 'lcd.noCursor', 'lcd.blink',
  'lcd.noBlink', 'lcd.display', 'lcd.noDisplay', 'lcd.scrollDisplayLeft',
  'lcd.scrollDisplayRight', 'lcd.autoscroll', 'lcd.noAutoscroll',
  'lcd.leftToRight', 'lcd.rightToLeft', 'lcd.createChar',
];

export function CodeEditor() {
  const { state, dispatch } = useApp();
  const [copied, setCopied] = useState(false);

  const handleEditorChange = useCallback((value: string | undefined) => {
    if (value !== undefined) {
      dispatch({ type: 'UPDATE_CODE', payload: value });
    }
  }, [dispatch]);

  const handleEditorMount = (_editor: editor.IStandaloneCodeEditor, monaco: typeof import('monaco-editor')) => {
    // Register Arduino language
    monaco.languages.register({ id: 'arduino' });
    
    const langConfig: languages.LanguageConfiguration = {
      comments: {
        lineComment: '//',
        blockComment: ['/*', '*/'] as [string, string],
      },
      brackets: [
        ['{', '}'],
        ['[', ']'],
        ['(', ')'],
      ] as [string, string][],
      autoClosingPairs: [
        { open: '{', close: '}' },
        { open: '[', close: ']' },
        { open: '(', close: ')' },
        { open: '"', close: '"' },
        { open: "'", close: "'" },
      ],
      surroundingPairs: [
        { open: '{', close: '}' },
        { open: '[', close: ']' },
        { open: '(', close: ')' },
        { open: '"', close: '"' },
        { open: "'", close: "'" },
      ],
    };
    
    monaco.languages.setLanguageConfiguration('arduino', langConfig);
    
    monaco.languages.setMonarchTokensProvider('arduino', {
      keywords: arduinoKeywords,
      functions: arduinoFunctions,
      operators: [
        '=', '>', '<', '!', '~', '?', ':',
        '==', '<=', '>=', '!=', '&&', '||', '++', '--',
        '+', '-', '*', '/', '&', '|', '^', '%', '<<', '>>',
      ],
      symbols: /[=><!~?:&+\-*\/\^%]+/,
      tokenizer: {
        root: [
          [/[a-zA-Z_]\w*/, {
            cases: {
              '@keywords': 'keyword',
              '@functions': 'function',
              '@default': 'identifier',
            },
          }],
          [/[{}\[\]()]/, '@brackets'],
          [/@symbols/, {
            cases: {
              '@operators': 'operator',
              '@default': '',
            },
          }],
          [/\d*\.?\d+([eE][-+]?\d+)?/, 'number'],
          [/[;,.]/, 'delimiter'],
          ["'([^'\\]|\\.)*'", 'string'],
          ['"([^"\\]|\\.)*$', 'string.invalid'],
          ['"', { token: 'string.quote', bracket: '@open', next: '@string' }],
          ['\/\/.*$', 'comment'],
          ['\/\*', 'comment', '@comment'],
        ],
        string: [
          ['[^\\"]+', 'string'],
          ['\\.', 'string.escape'],
          ['"', { token: 'string.quote', bracket: '@close', next: '@pop' }],
        ],
        comment: [
          ['[^\/*]+', 'comment'],
          ['\*\/', 'comment', '@pop'],
          ['[\/*]', 'comment'],
        ],
      },
    });

    // Set editor theme
    monaco.editor.defineTheme('arduino-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'keyword', foreground: '#c586c0' },
        { token: 'function', foreground: '#dcdcaa' },
        { token: 'number', foreground: '#b5cea8' },
        { token: 'string', foreground: '#ce9178' },
        { token: 'comment', foreground: '#6a9955' },
        { token: 'operator', foreground: '#d4d4d4' },
      ],
      colors: {
        'editor.background': '#1e293b',
        'editor.lineHighlightBackground': '#33415550',
        'editorLineNumber.foreground': '#64748b',
        'editorLineNumber.activeForeground': '#94a3b8',
        'editor.selectionBackground': '#3b82f650',
        'editor.inactiveSelectionBackground': '#3b82f330',
      },
    });

    monaco.editor.setTheme('arduino-dark');
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(state.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([state.code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = state.activeFile || 'sketch.ino';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleNewFile = () => {
    const fileName = prompt('Enter file name:');
    if (fileName) {
      dispatch({ type: 'OPEN_FILE', payload: fileName });
    }
  };

  const handleCloseFile = (file: string) => {
    dispatch({ type: 'CLOSE_FILE', payload: file });
  };

  const handleTabClick = (file: string) => {
    dispatch({ type: 'SET_ACTIVE_FILE', payload: file });
  };

  return (
    <div className="flex flex-col h-full bg-card border-l border-border">
      {/* Tabs */}
      <div className="flex items-center border-b border-border bg-secondary/30 overflow-x-auto">
        {state.openFiles.map((file) => (
          <button
            key={file}
            onClick={() => handleTabClick(file)}
            className={cn(
              "flex items-center gap-2 px-3 py-2 text-sm border-r border-border min-w-[100px] max-w-[150px] transition-colors",
              state.activeFile === file 
                ? "bg-card text-foreground" 
                : "text-muted-foreground hover:bg-secondary/50"
            )}
          >
            <FileCode className="w-4 h-4 shrink-0" />
            <span className="truncate flex-1">{file}</span>
            {state.openFiles.length > 1 && (
              <X 
                className="w-3 h-3 shrink-0 opacity-50 hover:opacity-100" 
                onClick={(e) => {
                  e.stopPropagation();
                  handleCloseFile(file);
                }}
              />
            )}
          </button>
        ))}
        <Button 
          variant="ghost" 
          size="icon" 
          className="w-8 h-8 shrink-0"
          onClick={handleNewFile}
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between px-3 py-1 border-b border-border bg-secondary/20">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {state.isModified && <span className="text-amber-500 mr-1">●</span>}
            {state.activeFile}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="w-7 h-7" onClick={handleCopyCode}>
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          </Button>
          <Button variant="ghost" size="icon" className="w-7 h-7" onClick={handleDownload}>
            <Download className="w-3.5 h-3.5" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="w-7 h-7">
                <Settings className="w-3.5 h-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Format Code</DropdownMenuItem>
              <DropdownMenuItem>Find and Replace</DropdownMenuItem>
              <DropdownMenuItem>Go to Line</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-hidden">
        <Editor
          height="100%"
          language="arduino"
          value={state.code}
          onChange={handleEditorChange}
          onMount={handleEditorMount}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            lineNumbers: 'on',
            roundedSelection: false,
            scrollBeyondLastLine: false,
            readOnly: false,
            automaticLayout: true,
            tabSize: 2,
            insertSpaces: true,
            wordWrap: 'on',
            folding: true,
            renderLineHighlight: 'all',
            matchBrackets: 'always',
            autoClosingBrackets: 'always',
            autoClosingQuotes: 'always',
            formatOnPaste: true,
            formatOnType: true,
          }}
        />
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between px-3 py-1 border-t border-border bg-secondary/20 text-xs text-muted-foreground">
        <div className="flex items-center gap-4">
          <span>Arduino</span>
          <span>UTF-8</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Ln {state.code.split('\n').length}, Col 1</span>
          <span>{state.code.length} chars</span>
        </div>
      </div>
    </div>
  );
}
