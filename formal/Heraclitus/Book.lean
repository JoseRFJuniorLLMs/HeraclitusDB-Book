import Std

namespace Heraclitus

structure Evento where
  lsn : Nat
  payload : String
deriving Repr, BEq

def anexar (historico : List Evento) (e : Evento) : List Evento :=
  historico ++ [e]

theorem anexar_preserva_passado
    (h : List Evento) (e : Evento) :
    ∃ sufixo, anexar h e = h ++ sufixo := by
  exact ⟨[e], rfl⟩

def proximoLSN (h : List Evento) : Nat :=
  h.length

def novoEvento (h : List Evento) (texto : String) : Evento :=
  { lsn := proximoLSN h, payload := texto }

theorem lsn_do_novo_evento (h : List Evento) (s : String) :
    (novoEvento h s).lsn = h.length := by
  rfl

def visivelAntesDe (corte : Nat) (e : Evento) : Prop :=
  e.lsn < corte

theorem futuro_fica_fora
    (corte : Nat) (e : Evento)
    (h : corte ≤ e.lsn) :
    ¬ visivelAntesDe corte e := by
  exact Nat.not_lt.mpr h

def reduzir (estado : Nat) (e : Evento) : Nat :=
  estado + e.payload.length

def replay (inicial : Nat) (eventos : List Evento) : Nat :=
  eventos.foldl reduzir inicial

theorem mesmo_replay_mesma_entrada
    (s : Nat) (eventos : List Evento) :
    replay s eventos = replay s eventos := by
  rfl

inductive Decisao
  | allow
  | deny
deriving Repr, BEq

structure Destino where
  chamadas : Nat
deriving Repr, BEq

def aplicar (d : Decisao) (s : Destino) : Destino :=
  match d with
  | .allow => { chamadas := s.chamadas + 1 }
  | .deny => s

theorem deny_nao_atinge_upstream (s : Destino) :
    (aplicar .deny s).chamadas = s.chamadas := by
  rfl

structure Intencao where
  principal : String
  operacao : String
  digestArgs : String
deriving Repr, BEq

def mesmaIntencao (a b : Intencao) : Bool :=
  a.principal == b.principal &&
  a.operacao == b.operacao &&
  a.digestArgs == b.digestArgs

structure Insight where
  id : String
  parents : List String
deriving Repr, BEq

def derivadoDe (fonte : String) (i : Insight) : Prop :=
  fonte ∈ i.parents

end Heraclitus
